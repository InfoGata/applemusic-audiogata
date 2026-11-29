import { MessageType, UiMessageType } from "./shared";
import { Button } from "./components/ui/button";
import { useState, useEffect } from "preact/hooks";
import { Input } from "./components/ui/input";

const sendMessage = (message: UiMessageType) => {
  parent.postMessage(message, "*");
};

const App = () => {
  const [isSignedIn, setIsSignedIn] = useState(false);
  // The token the plugin is using (the user's own or the bundled default),
  // and the one the user typed, "" meaning the default.
  const [activeDeveloperToken, setActiveDeveloperToken] = useState("");
  const [developerToken, setDeveloperToken] = useState("");
  const [appName, setAppName] = useState("AudioGata Apple Music Plugin");
  const [appBuild, setAppBuild] = useState("1.0.0");

  useEffect(() => {
    const onMessage = (event: MessageEvent<MessageType>) => {
      switch (event.data.type) {
        case "info":
          setActiveDeveloperToken(event.data.developerToken);
          setDeveloperToken(event.data.customDeveloperToken);
          setAppName(event.data.appName);
          setAppBuild(event.data.appBuild);
          break;
        case "login":
          setIsSignedIn(true);
          break;
        default:
          // Exhaustive check - all message types handled above
          break;
      }
    };

    sendMessage({ type: "check-login" });
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const onLogin = async () => {
    if (!window.MusicKit) {
      const script = document.createElement('script');
      script.src = 'https://js-cdn.music.apple.com/musickit/v3/musickit.js';
      script.onload = async () => {
        await performLogin();
      };
      document.head.appendChild(script);
    } else {
      await performLogin();
    }
  };

  const performLogin = async () => {
    try {
      const musicKit = await window.MusicKit.configure({
        developerToken: developerToken.trim() || activeDeveloperToken,
        app: {
          name: appName,
          build: appBuild
        }
      });

      const userToken = await musicKit.authorize();

      sendMessage({
        type: "login",
        userToken: userToken
      });

      setIsSignedIn(true);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const onLogout = () => {
    setIsSignedIn(false);
    sendMessage({ type: "logout" });
  };

  const onSaveSettings = () => {
    sendMessage({
      type: "set-keys",
      developerToken: developerToken,
      appName: appName,
      appBuild: appBuild
    });
  };

  const saveButtonText = "Save Settings";

  return (
    <div className="flex flex-col gap-4 p-4">
      {isSignedIn ? (
        <div>
          <Button onClick={onLogout}>Logout</Button>
        </div>
      ) : (
        <div className="space-y-4">
          <Button onClick={onLogin} disabled={!activeDeveloperToken}>
            Login with Apple Music
          </Button>

          <p className="text-sm">
            Sign in with the Apple ID that has your Apple Music subscription.
          </p>

          <details className="text-sm space-y-2">
            <summary className="cursor-pointer font-semibold">Advanced</summary>
            <p>
              The plugin comes with a MusicKit developer token. To use your own
              instead, generate one from a MusicKit key in your{" "}
              <a
                href="https://developer.apple.com/account/resources/authkeys/list"
                target="_blank"
                className="text-blue-500 underline"
              >
                Apple Developer account
              </a>{" "}
              and paste it here. Leave it blank to use the bundled token.
            </p>
              <div className="space-y-2">
              <Input
                placeholder="Developer Token (optional)"
                value={developerToken}
                onChange={(e: any) => {
                  const value = (e.target as HTMLInputElement).value;
                  setDeveloperToken(value);
                }}
              />
              <Input
                placeholder="App Name"
                value={appName}
                onChange={(e: any) => {
                  const value = (e.target as HTMLInputElement).value;
                  setAppName(value);
                }}
              />
              <Input
                placeholder="App Build"
                value={appBuild}
                onChange={(e: any) => {
                  const value = (e.target as HTMLInputElement).value;
                  setAppBuild(value);
                }}
              />
              <Button onClick={onSaveSettings}>{saveButtonText}</Button>
            </div>
          </details>

        </div>
      )}
    </div>
  );
};

export default App;
