# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

First-year university students presenting an AI-and-environment course project, and classmates or instructors evaluating the demonstration.

## Product Purpose

Provide a Chinese-language web prototype that demonstrates how environmental noise in an audio recording can be reduced, lets visitors compare the original and processed sound, and explains the method in accessible terms.

## Positioning

The prototype processes audio locally in the browser with explainable digital signal processing. It is an educational demonstration, not inference from a trained AI model; its environmental value is to help people explore sound pollution and recording cleanup without uploading audio.

## Operating Context

Visitors select or drop an audio file, preview it, adjust a small set of understandable processing controls, run noise reduction, compare the result, and download the processed audio. The project is intended for a first-year course presentation.

## Capabilities and Constraints

- Audio processing must run locally in the browser and must not require API keys or an external processing service.
- The interface must distinguish demo-level signal processing from genuine AI model inference and must not claim model-based denoising.
- The prototype should accept common browser-decodable audio formats and expose processing status, playback, comparison, and download.
- Processing quality depends on the recording and chosen settings; this is a learning prototype, not a professional restoration tool.

## Evidence on Hand

The project brief specifies the course theme and a creative report covering background, problem definition, solution, technology, expected effects, and limitations. No trained model, measured denoising benchmark, audio dataset, or team details were provided.

## Product Principles

- Be transparent about what the prototype does and does not do.
- Keep uploaded audio on the visitor's device.
- Make the audio comparison the central proof of the experience.
- Explain the processing in terms a first-year student can present.
- Connect cleaner recordings to awareness of environmental sound without overstating environmental impact.
