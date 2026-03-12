package com.easytranslateai

import com.facebook.react.bridge.*
import com.google.mlkit.common.model.DownloadConditions
import com.google.mlkit.common.model.RemoteModelManager
import com.google.mlkit.nl.translate.*
import java.util.*

class MLKitTranslatorModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName() = "MLKitTranslator"

    private val translators = mutableMapOf<String, Translator>()
    private val modelManager = RemoteModelManager.getInstance()

    private fun getLanguageCode(code: String): Int {
        return when (code.lowercase(Locale.ROOT)) {
            "af" -> TranslateLanguage.AFRIKAANS
            "ar" -> TranslateLanguage.ARABIC
            "be" -> TranslateLanguage.BELARUSIAN
            "bg" -> TranslateLanguage.BULGARIAN
            "bn" -> TranslateLanguage.BENGALI
            "ca" -> TranslateLanguage.CATALAN
            "cs" -> TranslateLanguage.CZECH
            "cy" -> TranslateLanguage.WELSH
            "da" -> TranslateLanguage.DANISH
            "de" -> TranslateLanguage.GERMAN
            "el" -> TranslateLanguage.GREEK
            "en" -> TranslateLanguage.ENGLISH
            "eo" -> TranslateLanguage.ESPERANTO
            "es" -> TranslateLanguage.SPANISH
            "et" -> TranslateLanguage.ESTONIAN
            "fa" -> TranslateLanguage.PERSIAN
            "fi" -> TranslateLanguage.FINNISH
            "fr" -> TranslateLanguage.FRENCH
            "ga" -> TranslateLanguage.IRISH
            "gl" -> TranslateLanguage.GALICIAN
            "gu" -> TranslateLanguage.GUJARATI
            "he" -> TranslateLanguage.HEBREW
            "hi" -> TranslateLanguage.HINDI
            "hr" -> TranslateLanguage.CROATIAN
            "ht" -> TranslateLanguage.HAITIAN_CREOLE
            "hu" -> TranslateLanguage.HUNGARIAN
            "id" -> TranslateLanguage.INDONESIAN
            "is" -> TranslateLanguage.ICELANDIC
            "it" -> TranslateLanguage.ITALIAN
            "ja" -> TranslateLanguage.JAPANESE
            "ka" -> TranslateLanguage.GEORGIAN
            "kn" -> TranslateLanguage.KANNADA
            "ko" -> TranslateLanguage.KOREAN
            "lt" -> TranslateLanguage.LITHUANIAN
            "lv" -> TranslateLanguage.LATVIAN
            "mk" -> TranslateLanguage.MACEDONIAN
            "mr" -> TranslateLanguage.MARATHI
            "ms" -> TranslateLanguage.MALAY
            "mt" -> TranslateLanguage.MALTESE
            "nl" -> TranslateLanguage.DUTCH
            "no" -> TranslateLanguage.NORWEGIAN
            "pl" -> TranslateLanguage.POLISH
            "pt" -> TranslateLanguage.PORTUGUESE
            "ro" -> TranslateLanguage.ROMANIAN
            "ru" -> TranslateLanguage.RUSSIAN
            "sk" -> TranslateLanguage.SLOVAK
            "sl" -> TranslateLanguage.SLOVENIAN
            "sq" -> TranslateLanguage.ALBANIAN
            "sv" -> TranslateLanguage.SWEDISH
            "sw" -> TranslateLanguage.SWAHILI
            "ta" -> TranslateLanguage.TAMIL
            "te" -> TranslateLanguage.TELUGU
            "th" -> TranslateLanguage.THAI
            "tl" -> TranslateLanguage.TAGALOG
            "tr" -> TranslateLanguage.TURKISH
            "uk" -> TranslateLanguage.UKRAINIAN
            "ur" -> TranslateLanguage.URDU
            "vi" -> TranslateLanguage.VIETNAMESE
            "zh" -> TranslateLanguage.CHINESE
            else -> TranslateLanguage.ENGLISH
        }
    }

    @ReactMethod
    fun downloadLanguageModel(languageCode: String, promise: Promise) {
        try {
            val langCode = getLanguageCode(languageCode)
            val model = TranslateRemoteModel.Builder(langCode).build()
            val conditions = DownloadConditions.Builder()
                .requireWifi()
                .build()

            modelManager.download(model, conditions)
                .addOnSuccessListener {
                    promise.resolve(null)
                }
                .addOnFailureListener { e ->
                    promise.reject("DOWNLOAD_ERROR", e.message, e)
                }
        } catch (e: Exception) {
            promise.reject("DOWNLOAD_ERROR", e.message, e)
        }
    }

    @ReactMethod
    fun deleteLanguageModel(languageCode: String, promise: Promise) {
        try {
            val langCode = getLanguageCode(languageCode)
            val model = TranslateRemoteModel.Builder(langCode).build()

            modelManager.deleteDownloadedModel(model)
                .addOnSuccessListener {
                    // Remove from cache
                    translators.remove(languageCode)
                    promise.resolve(null)
                }
                .addOnFailureListener { e ->
                    promise.reject("DELETE_ERROR", e.message, e)
                }
        } catch (e: Exception) {
            promise.reject("DELETE_ERROR", e.message, e)
        }
    }

    @ReactMethod
    fun isLanguageModelDownloaded(languageCode: String, promise: Promise) {
        try {
            val langCode = getLanguageCode(languageCode)
            val model = TranslateRemoteModel.Builder(langCode).build()

            modelManager.isModelDownloaded(model)
                .addOnSuccessListener { isDownloaded ->
                    promise.resolve(isDownloaded)
                }
                .addOnFailureListener { e ->
                    promise.reject("CHECK_ERROR", e.message, e)
                }
        } catch (e: Exception) {
            promise.reject("CHECK_ERROR", e.message, e)
        }
    }

    @ReactMethod
    fun getDownloadedModels(promise: Promise) {
        try {
            modelManager.getDownloadedModels(TranslateRemoteModel::class.java)
                .addOnSuccessListener { models ->
                    val languageCodes = WritableNativeArray()
                    models.forEach { model ->
                        // Extract language code from model
                        val langCode = model.language
                        languageCodes.pushString(langCode)
                    }
                    promise.resolve(languageCodes)
                }
                .addOnFailureListener { e ->
                    promise.reject("GET_MODELS_ERROR", e.message, e)
                }
        } catch (e: Exception) {
            promise.reject("GET_MODELS_ERROR", e.message, e)
        }
    }

    @ReactMethod
    fun translateOffline(
        text: String,
        sourceLanguage: String,
        targetLanguage: String,
        promise: Promise
    ) {
        try {
            val sourceLangCode = getLanguageCode(sourceLanguage)
            val targetLangCode = getLanguageCode(targetLanguage)

            val options = TranslatorOptions.Builder()
                .setSourceLanguage(sourceLangCode)
                .setTargetLanguage(targetLangCode)
                .build()

            val translatorKey = "$sourceLanguage-$targetLanguage"
            val translator = translators.getOrPut(translatorKey) {
                Translation.getClient(options)
            }

            val conditions = DownloadConditions.Builder()
                .requireWifi()
                .build()

            translator.downloadModelIfNeeded(conditions)
                .addOnSuccessListener {
                    translator.translate(text)
                        .addOnSuccessListener { translatedText ->
                            promise.resolve(translatedText)
                        }
                        .addOnFailureListener { e ->
                            promise.reject("TRANSLATE_ERROR", e.message, e)
                        }
                }
                .addOnFailureListener { e ->
                    promise.reject("MODEL_DOWNLOAD_ERROR", e.message, e)
                }
        } catch (e: Exception) {
            promise.reject("TRANSLATE_ERROR", e.message, e)
        }
    }

    @ReactMethod
    fun getModelSize(languageCode: String, promise: Promise) {
        // ML Kit models are approximately 30-40 MB each
        // This is an approximation since ML Kit doesn't provide exact sizes
        promise.resolve(35 * 1024 * 1024) // 35 MB in bytes
    }
}
