# GenOffice Privacy

Last updated: December 24, 2026

GenOffice opens, edits, and saves documents locally. Documents never leave this
device: there is no telemetry, no analytics, no cloud project sync, no search
service, no image or video generation service and no remote media analysis
built into this build.

## What runs locally

- **Editing and saving.** Files are read and written on this computer only.
- **File search.** The index is built from your local files, is queried
  locally, and is never uploaded. Results are ranked on this device; there is no
  reranking request to any external service.
- **Attachments and images.** Attachment text is parsed locally. Images you
  insert come from local files, clipboard data or the open document.

## AI chat

The AI panel talks only to the model provider you configure yourself (Claude,
Gemini, OpenAI, a local or self-hosted OpenAI-compatible endpoint, or a local CLI
agent). When you send a message, that request — the conversation, the attached
document excerpt and any attachment text you included — goes to the provider you
picked, under that provider's terms. Nothing is sent anywhere else, and no
request is made while you are not using the panel.

There is no GenOffice account, no sign-in and no bundled cloud model: an
unconfigured install simply shows that no provider is configured.

## Network information

The outbound requests this build makes are:

- the model calls you send to the provider you configured — as the HTTPS
  recipient it necessarily sees the connection's public IP address and transport
  metadata, and GenOffice adds no identifiers beyond what the provider's API
  requires;
- an update check against GitHub's public releases API, which carries no
  document content, no identifiers and no usage data.

Nothing else leaves the machine.

## Data not collected

GenOffice does not collect, transmit or store on any server:

- document content, file names or file paths (other than in the request you
  explicitly send to your own model provider)
- usage statistics, launch events or crash reports
- account identity or email addresses

Source builds and packaged builds behave identically: no telemetry endpoint is
compiled in.
