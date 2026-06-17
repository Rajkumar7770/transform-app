import React, { useRef, useState, useEffect } from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  Platform,
  BackHandler,
} from "react-native";
import { WebView, WebViewNavigation } from "react-native-webview";

// ─── CONFIGURATION ─────────────────────────────────────────────────────────
// When developing locally, use your machine's local IP.
// For production, build the Vite app and serve it, or host it.

// To find your local IP on Windows: run `ipconfig` and use the IPv4 address.
// Replace this with your actual IP or hosted URL:
const WEB_APP_URL = "https://0535b34ce2148a.lhr.life";

// ─── MAIN APP ──────────────────────────────────────────────────────────────
export default function App() {
  const webViewRef = useRef<WebView>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [canGoBack, setCanGoBack] = useState(false);

  // Handle Android back button
  useEffect(() => {
    if (Platform.OS !== "android") return;

    const handler = () => {
      if (canGoBack && webViewRef.current) {
        webViewRef.current.goBack();
        return true; // prevent default
      }
      return false; // allow default (exit app)
    };

    const sub = BackHandler.addEventListener("hardwareBackPress", handler);
    return () => sub.remove();
  }, [canGoBack]);

  const onNavigationStateChange = (navState: WebViewNavigation) => {
    setCanGoBack(navState.canGoBack);
  };

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <StatusBar style="light" />
        <Text style={styles.errorIcon}>⚡</Text>
        <Text style={styles.errorTitle}>Connection Error</Text>
        <Text style={styles.errorText}>
          Could not connect to the TRANSFORM web app.
        </Text>
        <Text style={styles.errorSubtext}>
          Make sure the Vite dev server is running:{"\n"}
          <Text style={styles.errorCode}>npm run dev -- --host</Text>
          {"\n\n"}and update the URL in App.tsx:{"\n"}
          <Text style={styles.errorCode}>{WEB_APP_URL}</Text>
        </Text>
        <Text
          style={styles.retryBtn}
          onPress={() => {
            setError(false);
            setLoading(true);
          }}
        >
          Retry
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#080B12" />

      <WebView
        ref={webViewRef}
        source={{ uri: WEB_APP_URL }}
        style={styles.webview}
        onNavigationStateChange={onNavigationStateChange}
        onLoadStart={() => setLoading(true)}
        onLoadEnd={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
        onHttpError={() => {
          setLoading(false);
          setError(true);
        }}
        // Enable localStorage, DOM storage
        domStorageEnabled={true}
        javaScriptEnabled={true}
        // Dark status bar / theme
        allowsBackForwardNavigationGestures={true}
        // Allow file uploads (for progress photos)
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        // Inject JS to handle safe areas
        injectedJavaScript={`
          document.documentElement.style.setProperty('--safe-area-top', '${Platform.OS === "ios" ? 44 : 0}px');
          document.documentElement.style.setProperty('--safe-area-bottom', '${Platform.OS === "ios" ? 34 : 0}px');
          true;
        `}
        // Performance
        cacheEnabled={true}
        startInLoadingState={false}
        scalesPageToFit={true}
      />

      {/* Loading overlay */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingBox}>
            <Text style={styles.loadingIcon}>⚡</Text>
            <Text style={styles.loadingTitle}>TRANSFORM</Text>
            <Text style={styles.loadingSubtitle}>Fitness × DevOps</Text>
            <ActivityIndicator
              size="small"
              color="#F97316"
              style={{ marginTop: 16 }}
            />
          </View>
        </View>
      )}
    </View>
  );
}

// ─── STYLES ────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#080B12",
  },
  webview: {
    flex: 1,
    backgroundColor: "#080B12",
  },
  // Loading
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#080B12",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 100,
  },
  loadingBox: {
    alignItems: "center",
  },
  loadingIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  loadingTitle: {
    color: "#E2E8F0",
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: 1,
  },
  loadingSubtitle: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 4,
  },
  // Error
  errorContainer: {
    flex: 1,
    backgroundColor: "#080B12",
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  errorIcon: {
    fontSize: 56,
    marginBottom: 16,
  },
  errorTitle: {
    color: "#E2E8F0",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 8,
  },
  errorText: {
    color: "#94A3B8",
    fontSize: 14,
    textAlign: "center",
    marginBottom: 16,
    lineHeight: 22,
  },
  errorSubtext: {
    color: "#64748B",
    fontSize: 12,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 24,
  },
  errorCode: {
    color: "#F97316",
    fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
  },
  retryBtn: {
    color: "#fff",
    backgroundColor: "#F97316",
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 10,
    fontSize: 14,
    fontWeight: "700",
    overflow: "hidden",
  },
});
