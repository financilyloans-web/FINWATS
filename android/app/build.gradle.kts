plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val appUrl: String = (project.findProperty("FINWATS_APP_URL") as String?)
    ?.trim()
    ?.ifEmpty { null }
    ?: "https://finwats.vercel.app"

android {
    namespace = "com.finwats.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.finwats.app"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "0.8.2"

        buildConfigField("String", "APP_URL", "\"$appUrl\"")
    }

    signingConfigs {
        val ksPath = System.getenv("FINWATS_KEYSTORE_PATH")
        if (!ksPath.isNullOrBlank() && file(ksPath).exists()) {
            create("release") {
                storeFile = file(ksPath)
                storePassword = System.getenv("FINWATS_KEYSTORE_PASSWORD") ?: ""
                keyAlias = System.getenv("FINWATS_KEY_ALIAS") ?: "finwats"
                keyPassword = System.getenv("FINWATS_KEY_PASSWORD") ?: ""
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro",
            )
            signingConfigs.findByName("release")?.let {
                signingConfig = it
            }
        }
        debug {
            applicationIdSuffix = ".debug"
            versionNameSuffix = "-debug"
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    buildFeatures {
        buildConfig = true
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.activity:activity-ktx:1.9.3")
    implementation("androidx.webkit:webkit:1.12.1")
}
