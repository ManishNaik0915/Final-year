import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { COLORS } from '../utils/colors';
import Button from '../components/Button';
import Input from '../components/Input';
import { authService } from '../services/auth';
import { useAuth } from '../context/AuthContext';

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState('');   // ✅ backend expects username, not email
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();

  // ── Validation ────────────────────────────────────────────────────────────

  const validateForm = () => {
    const newErrors = {};
    if (!username.trim()) newErrors.username = 'Username is required';
    if (!password) newErrors.password = 'Password is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      // ✅ Backend POST /auth/login expects: { username, password }
      const response = await authService.login(username.trim(), password);

      // ✅ Backend returns: { access_token, token_type, user: { user_id, username, email, ... } }
      await login(response.access_token, response.user);
      navigation.replace('Home');
    } catch (error) {
      Alert.alert('Login Failed', error.message || 'Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      setLoading(true);
      const response = await authService.loginWithGoogle(userInfo.idToken);
      const { token, user } = response.data;
      await login(token, user);
      navigation.replace('Home');
    } catch (error) {
      Alert.alert('Error', error.message || 'Google login failed');
    } finally {
      setLoading(false);
    }
  };

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Login to continue exploring</Text>
      </View>

      {/* Form Card */}
      <View style={styles.formCard}>
        <Text style={styles.stepTitle}>Log In</Text>
        <Text style={styles.stepSubtitle}>Enter your username and password</Text>

        {/* ✅ Changed from email to username to match backend */}
        <Input
          label="Username"
          placeholder="Enter your username"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          error={errors.username}
        />

        <Input
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={errors.password}
        />

        <Text
          style={styles.forgotPassword}
          onPress={() => navigation.navigate('ForgotPassword')}
        >
          Forgot Password?
        </Text>

        <Button
          title="Login"
          onPress={handleLogin}
          loading={loading}
          style={styles.button}
        />

        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.line} />
        </View>

        <Button
          title="Continue with Google"
          onPress={handleGoogleLogin}
          variant="outline"
          style={styles.button}
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
            Sign Up
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

// ─── Styles (unchanged) ───────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7FB',
  },
  content: {
    padding: 24,
    paddingBottom: 48,
  },
  header: {
    marginBottom: 24,
    marginTop: Platform.OS === 'ios' ? 52 : 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#1A1A2E',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#7A7A9D',
    marginTop: 4,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#5B5FCF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 4,
  },
  stepSubtitle: {
    fontSize: 13,
    color: '#7A7A9D',
    marginBottom: 20,
  },
  forgotPassword: {
    fontSize: 13,
    color: '#5B5FCF',
    fontWeight: '600',
    textAlign: 'right',
    marginTop: 4,
    marginBottom: 8,
  },
  button: {
    marginTop: 8,
    marginBottom: 8,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#E8E8F0',
  },
  dividerText: {
    marginHorizontal: 12,
    color: '#7A7A9D',
    fontSize: 13,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  footerText: {
    color: '#7A7A9D',
    fontSize: 14,
  },
  link: {
    color: '#5B5FCF',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default LoginScreen;