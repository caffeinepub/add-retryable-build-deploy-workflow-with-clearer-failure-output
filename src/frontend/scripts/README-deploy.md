# Deployment Scripts Documentation

This directory contains deployment scripts for the BinBuddy application with built-in retry functionality and clear failure reporting.

## Overview

The deployment process is broken down into explicit steps with state tracking, allowing for safe retries after transient failures without manual cleanup or risk of corrupting canister state.

## Scripts

### `deploy.sh`

Main deployment script that runs the complete deployment process.

**Usage:**
