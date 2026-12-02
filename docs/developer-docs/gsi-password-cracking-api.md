---
sidebar_position: 1
title: Gemini APU password cracking API
description: REST API reference for a Wi-Fi password recovery tool running on the GSI Gemini APU.
---

# Gemini® APU password cracking API

## Introduction

The GSI Technology password cracking tool recovers Wi-Fi (WPA/WPA2) passwords from captured network traffic. The tool is designed for security professionals conducting authorized assessments of Wi-Fi network security by testing the strength of WPA/WPA2 passwords. It runs on the Gemini® Associative Processing Unit (APU) on the Leda-G® board, which delivers high performance with low power consumption.

The Password Cracking API is a REST API that lets you control the tool from your own applications. Use it to:

- Submit cracking jobs, either by entering the captured network values or by uploading a capture file.
- Choose how each job searches for the password: by trying every combination that matches a pattern (mask attack), by trying the words in a list (dictionary attack), or both.
- Set priorities, so that the most important jobs run first.
- Track each job's progress, and retrieve the password when the job finds it.

## How it works

You submit a **job** for one network. Each job contains one or more **tasks**, and each task tries a different way to find the password, such as a specific mask or a specific dictionary.

In a deployment with several Leda-G boards, tasks run in parallel. Tasks with a higher priority run first. As soon as one task finds the password, the tool stops the job's other tasks.

A typical workflow:

1. Get a token with [Authenticate](#authenticate).
2. Submit a job with [Create a job](#create-a-job), and save the job ID from the response.
3. Check the job with [Get a job](#get-a-job) until its status is `completed` or `stopped`.

## Authentication

Every request except [Authenticate](#authenticate) must include a token in the `Authorization` header:

```
Authorization: Bearer {token}
```

Tokens expire. A request with an expired token returns `401 Unauthorized`. To continue, authenticate again.

## Responses and errors

Every response body has the same structure. The examples below show only the contents of `payload`.

```json
{
  "payload": {},
  "status": "ok",
  "message": ""
}
```

When a request fails, `status` is `error` and `message` describes the problem. The API also returns a standard HTTP status code:

| Code | Meaning |
|---|---|
| `200 OK` / `201 Created` | The request succeeded. |
| `400 Bad Request` | A required field is missing, or a value is invalid. |
| `401 Unauthorized` | The token is missing or has expired, or the login details are wrong. |
| `404 Not Found` | No job exists with the ID in the path. |

## Endpoints

This sample shows the four endpoints of the basic workflow. The full reference covers 14 endpoints, including file upload, dictionary management, and user management.

| Method | Path | Description |
|---|---|---|
| `POST` | `/authenticate` | Get an access token. |
| `POST` | `/jobs` | Create a job. |
| `GET` | `/jobs/{id}` | Get a job's status and its tasks. |
| `POST` | `/jobs/{id}/terminate` | Stop a job. |

### Authenticate

`POST /authenticate`

Get an access token to use in every later request.

| Field | Type | Required | Description |
|---|---|---|---|
| `email` | string | Yes | The user's email address. |
| `password` | string | Yes | The user's password. |

**Example request**

```json
{
  "email": "user@example.com",
  "password": "{password}"
}
```

**Example response**

```json
{
  "token": "{token}"
}
```

### Create a job

`POST /jobs`

Create a cracking job for one network. Returns the new job's ID.

| Field | Type | Required | Description |
|---|---|---|---|
| `type` | string | Yes | The kind of captured data: `pmkid` or `deauth`. |
| `params` | object | Yes | The captured network values. For `pmkid`: `pmkid`, `ap_mac` (access point MAC address), `client_mac`, and `ssid` (network name, hex-encoded). For `deauth`: `ssid`, `frame2`, and either `frame1` or `frame3` (messages from the WPA 4-way handshake). |
| `tasks` | array | Yes | One or more tasks. Each task has a `mode` (`mask` or `dictionary`), a `value` (the mask pattern or dictionary name), and a `priority` (0–255, higher runs first). |

**Example request**

```json
{
  "type": "pmkid",
  "params": {
    "pmkid": "0123456789abcdef0123456789abcdef",
    "ap_mac": "001122334455",
    "client_mac": "66778899aabb",
    "ssid": "6578616d706c655f6e6574"
  },
  "tasks": [
    { "mode": "mask", "value": "?d?d?d?d?d?d?d?d", "priority": 100 },
    { "mode": "dictionary", "value": "rockyou.txt", "priority": 150 }
  ]
}
```

**Example response**

```json
{
  "id": "4f474e16-191d-4630-b655-43e84a5e60f0"
}
```

### Get a job

`GET /jobs/{id}`

Get the status of a job and of each of its tasks. `{id}` is the job ID returned by [Create a job](#create-a-job).

The response includes the job's `status` and `resolution` (see [Job and task status](#job-and-task-status)), its start and end times, `cracked_password` (`null` until the password is found), and the progress of each task.

**Example request**

```bash
curl https://{host}/jobs/4f474e16-191d-4630-b655-43e84a5e60f0 \
  -H "Authorization: Bearer {token}"
```

**Example response**

```json
{
  "id": "4f474e16-191d-4630-b655-43e84a5e60f0",
  "status": "in_progress",
  "resolution": null,
  "submit_time": "2020-07-01T12:10:30Z",
  "start_time": "2020-07-01T12:12:30Z",
  "end_time": null,
  "cracked_password": null,
  "tasks": [
    {
      "id": "197fa37f-d904-43f0-a8cc-0100ef668001",
      "status": "in_progress",
      "params": { "mode": "mask", "value": "?d?d?d?d?d?d?d?d", "priority": 100 },
      "progress": { "passwords_processed": 1000000, "passwords_total": 3000000, "percent": 33.3 }
    },
    {
      "id": "d4d962ea-ccba-4523-8f49-3b78e244b75c",
      "status": "completed",
      "resolution": "exhausted",
      "params": { "mode": "dictionary", "value": "rockyou.txt", "priority": 150 },
      "progress": { "passwords_processed": 3000000, "passwords_total": 3000000, "percent": 100 }
    }
  ]
}
```

### Terminate a job

`POST /jobs/{id}/terminate`

Stop a job and all of its unfinished tasks. The job's status changes to `stopped`, with the resolution `terminated`. The response payload is empty.

**Example request**

```bash
curl -X POST https://{host}/jobs/4f474e16-191d-4630-b655-43e84a5e60f0/terminate \
  -H "Authorization: Bearer {token}"
```

## Job and task status

| Status | Applies to | Meaning |
|---|---|---|
| `pending` | Task | Waiting, because tasks with a higher priority are running. |
| `in_progress` | Job, task | Running. A job is in progress while any of its tasks is running. |
| `halted` | Task | Paused, because a task with a higher priority started. |
| `completed` | Job, task | Finished. The resolution is `cracked` (password found) or `exhausted` (every candidate tried, no match). |
| `stopped` | Job, task | Ended early. For a job, the resolution is `terminated` or `error`. For a task, it is `job_cracked` (another task found the password), `job_terminated`, or `error`. |
