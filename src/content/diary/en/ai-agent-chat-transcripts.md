---
number: 1
title: "How my AI agent saves chat transcripts to GitHub"
description: "ScribeMD turns long conversations on grok.com, including Grok Bots, into clean Markdown files and saves them directly to my GitHub inbox."
published: "2026-12-13"
updated: "2026-12-13"
tags: ["ai-agents", "markdown", "github"]
problem: "When I return to a project the next evening, a short summary is not always enough. Sometimes I need the exchange that led to a decision."
changed: "ScribeMD now saves the full conversation as a Markdown file in the Inbox/ folder of my personal knowledge base on GitHub."
how: "ScribeMD uses AI MD Exporter to export a long grok.com conversation, including Grok Bots, then saves the file to GitHub."
relatedProjects: ["ai-md-exporter"]
---

When I return to a project the next evening, I want to pick up where I left off. A short summary can tell me what I decided. Sometimes what I need is the exchange that led to that decision.

<img src="/images/ai-md-exporter-markdown-export.webp" width="1672" height="941" alt="AI MD Exporter — local Chrome extension exporting ChatGPT, Claude, Gemini, and Grok chats into organized Markdown (.md) files for Obsidian, GitHub, or a new AI chat" decoding="async" />

## From a chat to a Markdown file

I use ScribeMD, one of my AI agents, with a Chrome extension called **[AI MD Exporter v2.3.0](/tools/ai-md-exporter/)**. The [source](https://github.com/sasha-kunitsyn/ai-md-exporter) is public, in English, under the MIT license. Version 2.3.0 adds support for Grok Bots (`grok.com/bot/...`). Here’s the path a conversation takes.

1. ScribeMD uses the extension to export a long working conversation from `grok.com`.
2. The extension turns the full exchange into a clean Markdown file. In my setup, one chat is about **97–105 KB**.
3. ScribeMD saves the file directly to `Inbox/` in my personal knowledge base on GitHub.

## The next evening

I can go back to the exact question, the reply and the correction that came after it. The transcript is already in my inbox. I don’t have to select a long thread, copy it by hand or reconstruct the context from memory.
