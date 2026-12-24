#!/usr/bin/env bash
npx --yes --package coffeescript@2.7.1 -- coffee \
    --compile \
    --bare \
    --output ./dist/ \
    .