import * as SDK from "azure-devops-extension-sdk";

// Initialize the SDK
SDK.init().then(() => {
    console.log("SDK initialization successful");
}).catch((error) => {
    console.error("SDK initialization failed:", error);
});

// 