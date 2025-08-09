# V20
Using Angular version 20

## Google Drive API Integration
Installation:
```bash
yarn install
```
Run the app
```bash
yarn start
```

Using the API integration, we can connect to Google from Angular without any backend. This example shows a simple UI where users can:
  1. Login to their Google account
  2. Upload a file
  3. Display the uploaded files

Important:
1. Set the environemnt variables in environment.development.ts
2. Make sure the folder (set with FOLDER) is present at the root in your Google Drive


References:
[Quickstart with plain HTML and JS](https://developers.google.com/workspace/drive/api/quickstart/js)

Not really used
https://developers.google.com/workspace/drive/api/guides/manage-uploads#http_1
https://developers.google.com/workspace/drive/api/reference/rest/v3#service:-googleapis.comdrivev3
