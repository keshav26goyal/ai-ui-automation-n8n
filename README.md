# AI-Driven UI Test Automation with n8n & OpenAI

## Overview
This project demonstrates an AI-assisted UI automation framework where
Selenium tests are orchestrated using n8n and failures are analyzed by
an OpenAI agent to provide root-cause analysis and fix suggestions.

## Tech Stack
- Selenium WebDriver
- TestNG
- Maven
- Node.js
- n8n
- OpenAI API
- Gmail Notifications

## Architecture
Webhook → Test Runner → Selenium → AI Analysis → Email Alert

## How to Run

### Start Services
```bash
n8n
node test-runner/server.cjs

