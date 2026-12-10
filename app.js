(() => {
  const MAX_FILE_BYTES = 15 * 1024 * 1024;
  const MAX_DURATION_SECONDS = 90;
  const fileInput = document.querySelector("#audio-file");
  const dropZone = document.querySelector("#drop-zone");
  const fileReadout = document.querySelector("#file-readout");
  const fileName = document.querySelector("#file-name");
  const fileMeta = document.querySelector("#file-meta");
  const removeFileButton = document.querySelector("#remove-file");
  const originalPlayer = document.querySelector("#original-player");
  const processedPlayer = document.querySelector("#processed-player");
  const processedPlaceholder = document.querySelector("#processed-placeholder");
  const processButton = document.querySelector("#process-button");
  const processButtonLabel = document.querySelector("#process-button-label");
  const downloadButton = document.querySelector("#download-button");
  const processStatus = document.querySelector("#process-status");
  const compareStamp = document.querySelector("#compare-stamp");
  const processedCaption = document.querySelector("#processed-caption");
  const strengthInput = document.querySelector("#strength");
  const strengthValue = document.querySelector("#strength-value");
  const originalDuration = document.querySelector("#original-duration");
  const processedDuration = document.querySelector("#processed-duration");
  const originalCanvas = document.querySelector("#original-wave");
  const processedCanvas = document.querySelector("#processed-wave");
  const stepItems = [...document.querySelectorAll(".stage-item")];

  const profiles = {
    steady: { label: "稳定底噪", cutoff: 65, thresholdDb: -47 },
    rumble: { label: "低频轰鸣", cutoff: 105, thresholdDb: -51 },
    light: { label: "轻度清理", cutoff: 40, thresholdDb: -54 },
  };

  let audioContext;
  let sourceFile = null;
  let originalBuffer = null;
  let processedBuffer = null;
  let originalUrl = null;
  let processedUrl = null;
  let lastProcessedSettings = "";
  let isProcessing = false;

  const getSelectedProfile = () =>
    document.querySelector('input[name="profile"]:checked').value;

  const currentSettings = () =>
    `${getSelectedProfile()}:${strengthInput.value}`;

  function setStatus(message, isError = false) {
    processStatus.textContent = message;
    processStatus.classList.toggle("error-message", isError);
  }

  function updateStages(activeStep) {
    stepItems.forEach((item, index) => {
      item.classList.toggle("is-active", index + 1 === activeStep);
      item.classList.toggle("is-done", index + 1 < activeStep);
    });
  }

  function formatDuration(seconds) {
    if (!Number.isFinite(seconds)) return "—:—";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  function formatBytes(bytes) {
    return bytes < 1024 * 1024
      ? `${Math.max(1, Math.round(bytes / 1024))} KB`
      : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function revokeUrl(url) {
    if (url) URL.revokeObjectURL(url);
  }

  function resetProcessedResult() {
    revokeUrl(processedUrl);
    processedUrl = null;
    processedBuffer = null;
    lastProcessedSettings = "";
    processedPlayer.pause();
    processedPlayer.removeAttribute("src");
    processedPlayer.load();
    processedPlayer.hidden = true;
    processedPlaceholder.hidden = false;
    processedDuration.textContent = "—:—";
    processedCaption.textContent = "等待本地处理";
    compareStamp.textContent = "等待处理";
    compareStamp.classList.remove("is-ready");
    downloadButton.href = "#";
    downloadButton.setAttribute("aria-disabled", "true");
    downloadButton.tabIndex = -1;
    downloadButton.classList.add("is-disabled");
    downloadButton.textContent = "下载 WAV ↓";
    drawEmptyWaveform(processedCanvas);
  }

  function resetFile() {
    sourceFile = null;
    originalBuffer = null;
    revokeUrl(originalUrl);
    originalUrl = null;
    originalPlayer.pause();
    originalPlayer.removeAttribute("src");
    originalPlayer.load();
    originalPlayer.hidden = true;
    originalDuration.textContent = "—:—";
    fileInput.value = "";
    fileReadout.hidden = true;
    dropZone.hidden = false;
    processButton.disabled = true;
    processButtonLabel.textContent = "开始降噪";
    drawEmptyWaveform(originalCanvas);
    resetProcessedResult();
    updateStages(1);
    setStatus("选择音频后即可开始。处理过程不会上传文件。");
  }

  function createAudioContext() {
    const AudioContextConstructor =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      throw new Error("当前浏览器不支持 Web Audio API，请使用较新的 Chrome、Edge、Firefox 或 Safari。");
    }
    return new AudioContextConstructor();
  }

  async function loadAudioFile(file) {
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) {
      setStatus("文件超过 15 MB。请选择更短或更小的录音后重试。", true);
      return;
    }
    if (!file.type.startsWith("audio/") && !/\.(wav|mp3|m4a|aac|ogg|webm)$/i.test(file.name)) {
      setStatus("这看起来不是音频文件。请选择浏览器可解码的音频格式。", true);
      return;
    }

    resetFile();
    sourceFile = file;
    setStatus("正在本地读取并解码音频……");
    fileInput.disabled = true;
    processButton.disabled = true;

    try {
      audioContext = audioContext || createAudioContext();
      const encodedAudio = await file.arrayBuffer();
      const decoded = await audioContext.decodeAudioData(encodedAudio);
      if (decoded.duration > MAX_DURATION_SECONDS) {
        resetFile();
        throw new Error("录音超过 90 秒。为避免浏览器占用过多内存，请裁剪后再试。");
      }

      originalBuffer = decoded;
      originalUrl = URL.createObjectURL(file);
      originalPlayer.src = originalUrl;
      originalPlayer.hidden = false;
      originalDuration.textContent = formatDuration(decoded.duration);
      fileName.textContent = file.name;
      fileMeta.textContent = `${formatDuration(decoded.duration)} · ${decoded.numberOfChannels} 声道 · ${formatBytes(file.size)}`;
      fileReadout.hidden = false;
      dropZone.hidden = true;
      processButton.disabled = false;
      updateStages(2);
      drawWaveform(originalCanvas, decoded, "#315d67");
      setStatus("音频已在本地解码。选择背景声特征和强度，然后开始处理。");
    } catch (error) {
      resetFile();
      setStatus(error instanceof Error ? error.message : "无法读取这段音频，请检查格式后重试。", true);
    } finally {
      fileInput.disabled = false;
    }
  }

  function drawEmptyWaveform(canvas) {
    const context = prepareCanvas(canvas);
    if (!context) return;
    const { width, height } = canvas;
    context.clearRect(0, 0, width, height);
    context.strokeStyle = "#b8c6c0";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(0, height / 2);
    context.lineTo(width, height / 2);
    context.stroke();
  }

  function prepareCanvas(canvas) {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return null;
    const scale = Math.max(1, window.devicePixelRatio || 1);
    const width = Math.round(bounds.width * scale);
    const height = Math.round(bounds.height * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const context = canvas.getContext("2d");
    context.setTransform(scale, 0, 0, scale, 0, 0);
    return context;
  }

  function drawWaveform(canvas, buffer, color) {
    const context = prepareCanvas(canvas);
    if (!context) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const center = height / 2;
    const channelCount = buffer.numberOfChannels;
    const sampleCount = buffer.length;
    const samplesPerColumn = Math.max(1, Math.floor(sampleCount / width));

    context.clearRect(0, 0, width, height);
    context.fillStyle = color;
    for (let x = 0; x < width; x += 2) {
      const start = x * samplesPerColumn;
      const end = Math.min(sampleCount, start + samplesPerColumn);
      let peak = 0;
      for (let channel = 0; channel < channelCount; channel += 1) {
        const samples = buffer.getChannelData(channel);
        for (let sample = start; sample < end; sample += 1) {
          peak = Math.max(peak, Math.abs(samples[sample]));
        }
      }
      const barHeight = Math.max(1, peak * (height * 0.9));
      context.fillRect(x, center - barHeight / 2, 1, barHeight);
    }
  }

  function updateStrength() {
    strengthValue.value = `${strengthInput.value}%`;
    strengthValue.textContent = `${strengthInput.value}%`;
    markSettingsChanged();
  }

  function markSettingsChanged() {
    if (!processedBuffer) return;
    if (currentSettings() === lastProcessedSettings) {
      compareStamp.textContent = "结果已生成";
      compareStamp.classList.add("is-ready");
      downloadButton.textContent = "下载 WAV ↓";
      setStatus("当前设置与已处理结果一致。分别试听两段录音，再判断这组设置是否保留了想要的声音。");
      return;
    }
    compareStamp.textContent = "参数已变更";
    compareStamp.classList.remove("is-ready");
    downloadButton.textContent = "下载上次结果 ↓";
    setStatus("设置已更改；试听和下载仍是上一次结果。点击“重新处理”以应用新设置。");
  }

  async function processAudio() {
    if (!originalBuffer || isProcessing) return;
    const settingsKey = currentSettings();
    const selectedProfile = profiles[getSelectedProfile()];
    const strength = Number(strengthInput.value) / 100;
    isProcessing = true;
    processButton.disabled = true;
    removeFileButton.disabled = true;
    strengthInput.disabled = true;
    document.querySelectorAll('input[name="profile"]').forEach((input) => {
      input.disabled = true;
    });
    processButton.classList.add("is-processing");
    processButtonLabel.textContent = "正在处理";
    setStatus("第一步：用高通滤波减弱一部分低频声音……");

    try {
      const OfflineContextConstructor =
        window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!OfflineContextConstructor) {
        throw new Error("当前浏览器不支持离线音频处理，请换用较新的浏览器。");
      }

      const offlineContext = new OfflineContextConstructor(
        originalBuffer.numberOfChannels,
        originalBuffer.length,
        originalBuffer.sampleRate,
      );
      const source = offlineContext.createBufferSource();
      const highPass = offlineContext.createBiquadFilter();
      highPass.type = "highpass";
      highPass.frequency.value = selectedProfile.cutoff * (0.7 + strength);
      highPass.Q.value = 0.707;
      source.buffer = originalBuffer;
      source.connect(highPass);
      highPass.connect(offlineContext.destination);
      source.start(0);

      const filtered = await offlineContext.startRendering();
      setStatus("第二步：分析短时音量，并平滑衰减较轻的声音……");
      processedBuffer = await applySoftGate(filtered, selectedProfile.thresholdDb, strength);
      const wavBlob = encodeWav(processedBuffer);
      revokeUrl(processedUrl);
      processedUrl = URL.createObjectURL(wavBlob);
      processedPlayer.src = processedUrl;
      processedPlayer.hidden = false;
      processedPlaceholder.hidden = true;
      processedDuration.textContent = formatDuration(processedBuffer.duration);
      processedCaption.textContent = `${selectedProfile.label} · ${strengthInput.value}%`;
      compareStamp.textContent = "结果已生成";
      compareStamp.classList.add("is-ready");
      drawWaveform(processedCanvas, processedBuffer, "#657c21");
      downloadButton.href = processedUrl;
      downloadButton.setAttribute("aria-disabled", "false");
      downloadButton.tabIndex = 0;
      downloadButton.classList.remove("is-disabled");
      downloadButton.textContent = "下载 WAV ↓";
      lastProcessedSettings = settingsKey;
      updateStages(3);
      setStatus("处理完成。分别试听两段录音，再判断这组设置是否保留了想要的声音。");
    } catch (error) {
      setStatus(
        error instanceof Error ? `处理失败：${error.message}` : "处理失败，请检查音频后重试。",
        true,
      );
    } finally {
      isProcessing = false;
      removeFileButton.disabled = false;
      strengthInput.disabled = false;
      document.querySelectorAll('input[name="profile"]').forEach((input) => {
        input.disabled = false;
      });
      processButton.disabled = !originalBuffer;
      processButton.classList.remove("is-processing");
      processButtonLabel.textContent = processedBuffer ? "重新处理" : "开始降噪";
    }
  }

  async function applySoftGate(buffer, thresholdDb, strength) {
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, index) =>
      new Float32Array(buffer.getChannelData(index)),
    );
    const frameCount = buffer.length;
    const channelCount = channels.length;
    const windowSize = Math.max(128, Math.round(buffer.sampleRate * 0.01));
    const threshold = 10 ** ((thresholdDb + strength * 11) / 20);
    const thresholdPower = threshold * threshold;
    const attack = 0.012;
    const release = 0.0015;
    const framePowers = new Float32Array(frameCount);
    let runningPower = 0;
    let gain = 1;

    for (let frame = 0; frame < frameCount; frame += 1) {
      let framePower = 0;
      for (let channel = 0; channel < channelCount; channel += 1) {
        const sample = channels[channel][frame];
        framePower += sample * sample;
      }
      framePower /= channelCount;
      framePowers[frame] = framePower;
      runningPower += framePower;

      const expiredFrame = frame - windowSize;
      if (expiredFrame >= 0) {
        runningPower -= framePowers[expiredFrame];
      }

      const activeFrames = Math.min(frame + 1, windowSize);
      const localPower = Math.max(0, runningPower / activeFrames);
      const reduction = localPower < thresholdPower
        ? strength * (1 - Math.sqrt(localPower / thresholdPower))
        : 0;
      const targetGain = 1 - reduction;
      const smoothing = targetGain < gain ? attack : release;
      gain += (targetGain - gain) * smoothing;

      for (let channel = 0; channel < channelCount; channel += 1) {
        channels[channel][frame] *= gain;
      }

      if (frame > 0 && frame % 131072 === 0) {
        setStatus(`第二步：处理音频 ${Math.round((frame / frameCount) * 100)}%……`);
        await new Promise((resolve) => window.setTimeout(resolve, 0));
      }
    }

    const output = new AudioBuffer({
      numberOfChannels: channelCount,
      length: frameCount,
      sampleRate: buffer.sampleRate,
    });
    channels.forEach((channel, index) => output.copyToChannel(channel, index));
    return output;
  }

  function encodeWav(buffer) {
    const channelCount = buffer.numberOfChannels;
    const sampleRate = buffer.sampleRate;
    const bytesPerSample = 2;
    const blockAlign = channelCount * bytesPerSample;
    const dataSize = buffer.length * blockAlign;
    const output = new ArrayBuffer(44 + dataSize);
    const view = new DataView(output);
    let offset = 0;

    function writeString(value) {
      for (let index = 0; index < value.length; index += 1) {
        view.setUint8(offset, value.charCodeAt(index));
        offset += 1;
      }
    }

    writeString("RIFF");
    view.setUint32(offset, 36 + dataSize, true); offset += 4;
    writeString("WAVE");
    writeString("fmt ");
    view.setUint32(offset, 16, true); offset += 4;
    view.setUint16(offset, 1, true); offset += 2;
    view.setUint16(offset, channelCount, true); offset += 2;
    view.setUint32(offset, sampleRate, true); offset += 4;
    view.setUint32(offset, sampleRate * blockAlign, true); offset += 4;
    view.setUint16(offset, blockAlign, true); offset += 2;
    view.setUint16(offset, bytesPerSample * 8, true); offset += 2;
    writeString("data");
    view.setUint32(offset, dataSize, true); offset += 4;

    const channelData = Array.from({ length: channelCount }, (_, index) =>
      buffer.getChannelData(index),
    );
    for (let frame = 0; frame < buffer.length; frame += 1) {
      for (let channel = 0; channel < channelCount; channel += 1) {
        const sample = Math.max(-1, Math.min(1, channelData[channel][frame]));
        const pcmValue = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
        view.setInt16(offset, pcmValue, true);
        offset += 2;
      }
    }

    return new Blob([output], { type: "audio/wav" });
  }

  fileInput.addEventListener("change", (event) => {
    loadAudioFile(event.currentTarget.files?.[0]);
  });

  removeFileButton.addEventListener("click", resetFile);
  processButton.addEventListener("click", processAudio);
  strengthInput.addEventListener("input", updateStrength);
  document.querySelectorAll('input[name="profile"]').forEach((input) => {
    input.addEventListener("change", markSettingsChanged);
  });

  dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropZone.classList.add("is-dragging");
  });
  dropZone.addEventListener("dragleave", (event) => {
    if (!dropZone.contains(event.relatedTarget)) {
      dropZone.classList.remove("is-dragging");
    }
  });
  dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    dropZone.classList.remove("is-dragging");
    loadAudioFile(event.dataTransfer.files[0]);
  });

  const resizeObserver = new ResizeObserver(() => {
    if (originalBuffer) drawWaveform(originalCanvas, originalBuffer, "#315d67");
    else drawEmptyWaveform(originalCanvas);
    if (processedBuffer) drawWaveform(processedCanvas, processedBuffer, "#657c21");
    else drawEmptyWaveform(processedCanvas);
  });
  resizeObserver.observe(originalCanvas);
  resizeObserver.observe(processedCanvas);
  drawEmptyWaveform(originalCanvas);
  drawEmptyWaveform(processedCanvas);
})();
