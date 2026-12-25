import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  // 앱인토스 콘솔에 등록한 앱 이름(appName)과 똑같아야 업로드할 수 있어요.
  appName: 'office-villain',
  navigationBar: {
    transparentBackground: true,
    withTitle: false,
  },
  webView: {
    bounces: false,
    overScrollMode: 'never',
    allowsBackForwardNavigationGestures: false,
  },
  permissions: [],
  webBundleDir: 'dist',
});
