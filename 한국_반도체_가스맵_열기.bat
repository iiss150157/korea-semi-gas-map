@echo off
title 한국 반도체 x 산업용가스 연계맵
cd /d "%~dp0korea-semi-gas-map"
powershell -NoProfile -ExecutionPolicy Bypass -File "serve.ps1"