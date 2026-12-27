'use strict';

// Local self-hosted transcript hosting (custom patch).
// When TRANSCRIPT_PUBLIC_URL is set, the transcript HTML is written to
// TRANSCRIPT_DIR (default /app/transcripts) under an unguessable filename and a
// public link is returned, so the bot posts a clickable link instead of the raw
// .html file. When unset, returns null and the bot keeps its default behaviour.

const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const PUBLIC_URL = (process.env.TRANSCRIPT_PUBLIC_URL || '').replace(/\/+$/, '');
const DIR = process.env.TRANSCRIPT_DIR || '/app/transcripts';

function isLocalTranscriptConfigured() {
  return PUBLIC_URL.length > 0;
}

async function saveLocalTranscript(client, ticket, transcriptHtml) {
  if (!isLocalTranscriptConfigured() || !transcriptHtml) return null;
  try {
    await fs.mkdir(DIR, { recursive: true });
    const token = crypto.randomBytes(16).toString('hex');
    await fs.writeFile(path.join(DIR, `${token}.html`), transcriptHtml, 'utf8');
    const url = `${PUBLIC_URL}/${token}.html`;
    client?.logger?.info?.(`[LocalTranscript] saved -> ${url}`);
    return url;
  } catch (err) {
    client?.logger?.error?.('[LocalTranscript] save failed:', err);
    return null;
  }
}

module.exports = { saveLocalTranscript, isLocalTranscriptConfigured };
