# Run locally: python3 fetch_photos.py  (works only for Drive files shared "anyone with the link")
import json,urllib.request
for p in json.load(open('photos-manifest.json'))['photos']:
    try: urllib.request.urlretrieve(f"https://drive.google.com/uc?export=download&id={p['id']}",f"assets/img/{p['local']}");print('ok',p['local'])
    except Exception as e: print('FAILED',p['local'],e)
