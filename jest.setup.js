// Mock react-native entirely to avoid ES module issues
jest.mock('react-native', () => {
  const React = require('react');

  const mockComponent = (name) => {
    const Component = (props) => React.createElement(name, props, props.children);
    Component.displayName = name;
    return Component;
  };

  return {
    // Components
    View: mockComponent('View'),
    Text: mockComponent('Text'),
    StatusBar: mockComponent('StatusBar'),
    ScrollView: mockComponent('ScrollView'),
    TouchableOpacity: mockComponent('TouchableOpacity'),
    TouchableHighlight: mockComponent('TouchableHighlight'),
    TouchableWithoutFeedback: mockComponent('TouchableWithoutFeedback'),
    Image: mockComponent('Image'),
    TextInput: mockComponent('TextInput'),
    FlatList: mockComponent('FlatList'),
    SectionList: mockComponent('SectionList'),
    ActivityIndicator: mockComponent('ActivityIndicator'),
    Modal: mockComponent('Modal'),
    Pressable: mockComponent('Pressable'),

    // APIs
    StyleSheet: {
      create: (styles) => styles,
      flatten: (styles) => styles,
    },
    Platform: {
      OS: 'ios',
      Version: 14,
      select: (obj) => obj.ios,
    },
    Dimensions: {
      get: () => ({ width: 375, height: 667 }),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    },
    Animated: {
      View: mockComponent('Animated.View'),
      Text: mockComponent('Animated.Text'),
      Value: jest.fn(() => ({
        setValue: jest.fn(),
        interpolate: jest.fn(),
      })),
      timing: jest.fn(() => ({
        start: jest.fn(),
      })),
      spring: jest.fn(() => ({
        start: jest.fn(),
      })),
      parallel: jest.fn(),
      sequence: jest.fn(),
    },
  };
});

// Mock react-native-safe-area-context
jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  return {
    SafeAreaProvider: ({ children }) => React.createElement('SafeAreaProvider', {}, children),
    SafeAreaView: ({ children }) => React.createElement('SafeAreaView', {}, children),
    useSafeAreaInsets: () => ({ top: 0, right: 0, bottom: 0, left: 0 }),
  };
});

// Mock react-native-gesture-handler
jest.mock('react-native-gesture-handler', () => {
  const React = require('react');
  return {
    GestureHandlerRootView: ({ children, style }) => React.createElement('GestureHandlerRootView', { style }, children),
  };
});

// Mock react-native-reanimated
jest.mock('react-native-reanimated', () => {
  const React = require('react');
  return {
    default: {
      View: ({ children }) => React.createElement('Reanimated.View', {}, children),
      Text: ({ children }) => React.createElement('Reanimated.Text', {}, children),
      call: jest.fn(),
    },
  };
});

// Mock react-navigation
jest.mock('@react-navigation/native', () => {
  const React = require('react');
  return {
    NavigationContainer: ({ children }) => React.createElement('NavigationContainer', {}, children),
    useNavigation: () => ({
      navigate: jest.fn(),
      goBack: jest.fn(),
      reset: jest.fn(),
    }),
  };
});

// Mock react-navigation stacks
jest.mock('@react-navigation/native-stack', () => {
  const React = require('react');
  return {
    createNativeStackNavigator: () => ({
      Navigator: ({ children }) => React.createElement('NativeStackNavigator', {}, children),
      Screen: ({ children }) => React.createElement('NativeStackScreen', {}, children),
    }),
  };
});

// Mock react-navigation bottom-tabs
jest.mock('@react-navigation/bottom-tabs', () => {
  const React = require('react');
  return {
    createBottomTabNavigator: () => ({
      Navigator: ({ children }) => React.createElement('BottomTabNavigator', {}, children),
      Screen: ({ children }) => React.createElement('BottomTabScreen', {}, children),
    }),
  };
});

// Mock i18n to avoid loading native dependencies in tests
jest.mock('./src/i18n', () => ({
  default: {
    t: (key) => key,
    changeLanguage: jest.fn(),
    language: 'en',
  },
}));

// Mock zustand persist middleware FIRST (before create)
jest.mock('zustand/middleware', () => ({
  persist: (configCreator, options) => {
    // Return a function that zustand will call - this IS the config function
    return configCreator;
  },
  createJSONStorage: () => ({
    getItem: jest.fn().mockResolvedValue(null),
    setItem: jest.fn().mockResolvedValue(undefined),
    removeItem: jest.fn().mockResolvedValue(undefined),
  }),
}));

// Mock zustand
jest.mock('zustand', () => ({
  create: (configFn) => {
    let state = {};

    // Mock set function
    const set = (updates) => {
      if (typeof updates === 'function') {
        state = { ...state, ...updates(state) };
      } else {
        state = { ...state, ...updates };
      }
    };

    const get = () => state;
    const api = { setState: set, getState: get };

    // Initialize state
    if (typeof configFn === 'function') {
      const result = configFn(set, get, api);
      if (result && typeof result === 'object') {
        state = result;
      }
    }

    // Return a hook that always returns the same state
    return () => state;
  },
}));

// Mock react-native-linear-gradient
jest.mock('react-native-linear-gradient', () => {
  const React = require('react');
  return (props) => React.createElement('LinearGradient', props, props.children);
});

// Mock react-native-vector-icons
jest.mock('react-native-vector-icons/MaterialIcons', () => {
  const React = require('react');
  return (props) => React.createElement('MaterialIcons', props);
});

// Mock @react-native-async-storage/async-storage
jest.mock('@react-native-async-storage/async-storage', () => {
  const mockStorage = {
    getItem: jest.fn().mockResolvedValue(null),
    setItem: jest.fn().mockResolvedValue(undefined),
    removeItem: jest.fn().mockResolvedValue(undefined),
    clear: jest.fn().mockResolvedValue(undefined),
    getAllKeys: jest.fn().mockResolvedValue([]),
    multiGet: jest.fn().mockResolvedValue([]),
    multiSet: jest.fn().mockResolvedValue(undefined),
  };
  return mockStorage;
}, { virtual: true });
