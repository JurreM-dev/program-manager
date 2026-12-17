#!/bin/bash
set -e
dotnet restore ContactsApp.csproj
tps ContactsApp.csproj