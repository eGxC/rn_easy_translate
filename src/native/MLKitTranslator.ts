import { NativeModules } from 'react-native';

interface MLKitTranslatorModule {
  /**
   * Download language model for offline translation
   * @param languageCode Language code (e.g., 'en', 'vi', 'zh')
   * @returns Promise that resolves when download is complete
   */
  downloadLanguageModel(languageCode: string): Promise<void>;

  /**
   * Delete language model
   * @param languageCode Language code to delete
   */
  deleteLanguageModel(languageCode: string): Promise<void>;

  /**
   * Check if language model is downloaded
   * @param languageCode Language code to check
   * @returns Promise resolving to boolean indicating if model is downloaded
   */
  isLanguageModelDownloaded(languageCode: string): Promise<boolean>;

  /**
   * Get list of downloaded language models
   * @returns Promise resolving to array of language codes
   */
  getDownloadedModels(): Promise<string[]>;

  /**
   * Translate text offline using ML Kit
   * @param text Text to translate
   * @param sourceLanguage Source language code
   * @param targetLanguage Target language code
   * @returns Promise resolving to translated text
   */
  translateOffline(
    text: string,
    sourceLanguage: string,
    targetLanguage: string
  ): Promise<string>;

  /**
   * Get storage size of a language model
   * @param languageCode Language code
   * @returns Promise resolving to size in bytes
   */
  getModelSize(languageCode: string): Promise<number>;
}

const { MLKitTranslator } = NativeModules;

export default MLKitTranslator as MLKitTranslatorModule;
