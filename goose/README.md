# Goose

Goose loads declarative custom providers from `~/.config/goose/custom_providers/`.

```bash
mkdir -p ~/.config/goose/custom_providers
cp scrokroad.json ~/.config/goose/custom_providers/
export SCROKROAD_API_KEY=sk_sr_...   # never commit it
```

Then pick **Scrokroad** in `goose configure`. The model list is static; current ids and prices are on the [models page](https://scrokroad.com/models?utm_source=github-examples&utm_medium=repo&utm_campaign=distribution-1217&utm_content=goose).

Status: the file follows Goose's custom-provider format (checked against its loader); not yet run end-to-end with a live key.
