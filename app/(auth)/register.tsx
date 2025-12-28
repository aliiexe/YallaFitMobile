import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useAuth } from '../../contexts/AuthContext';
import { Colors, Spacing, FontSizes, BorderRadius } from '../../constants/colors';

export default function Register() {
    const router = useRouter();
    const { register } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState<'Coach' | 'Sportif'>('Sportif');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const validate = () => {
        let isValid = true;
        const newErrors = { name: '', email: '', password: '', confirmPassword: '' };

        if (!name.trim()) {
            newErrors.name = 'Nom complet requis';
            isValid = false;
        }

        if (!email) {
            newErrors.email = 'Email requis';
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email invalide';
            isValid = false;
        }

        if (!password) {
            newErrors.password = 'Mot de passe requis';
            isValid = false;
        } else if (password.length < 6) {
            newErrors.password = 'Minimum 6 caractères';
            isValid = false;
        }

        if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleRegister = async () => {
        if (!validate()) return;

        setLoading(true);
        try {
            await register({
                NomComplet: name,
                Email: email,
                MotDePasse: password,
                Role: role,
            });
            // Navigate to onboarding after successful registration
            router.replace('/(auth)/onboarding');
        } catch (error: any) {
            Alert.alert(
                'Erreur d\'inscription',
                error.response?.data?.message || 'Une erreur est survenue'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.header}>
                        <Text style={styles.logo}>🏋️</Text>
                        <Text style={styles.title}>Rejoignez YallaFit</Text>
                        <Text style={styles.subtitle}>Créez votre compte gratuitement</Text>
                    </View>

                    {/* Role Selection */}
                    <View style={styles.roleContainer}>
                        <Text style={styles.roleLabel}>Je suis :</Text>
                        <View style={styles.roleButtons}>
                            <TouchableOpacity
                                style={[
                                    styles.roleButton,
                                    role === 'Sportif' && styles.roleButtonActive,
                                ]}
                                onPress={() => setRole('Sportif')}
                            >
                                <Text style={styles.roleIcon}>🏃</Text>
                                <Text
                                    style={[
                                        styles.roleButtonText,
                                        role === 'Sportif' && styles.roleButtonTextActive,
                                    ]}
                                >
                                    Sportif
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[
                                    styles.roleButton,
                                    role === 'Coach' && styles.roleButtonActive,
                                ]}
                                onPress={() => setRole('Coach')}
                            >
                                <Text style={styles.roleIcon}>👨‍🏫</Text>
                                <Text
                                    style={[
                                        styles.roleButtonText,
                                        role === 'Coach' && styles.roleButtonTextActive,
                                    ]}
                                >
                                    Coach
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Form */}
                    <View style={styles.form}>
                        <Input
                            label="Nom complet"
                            placeholder="John Doe"
                            value={name}
                            onChangeText={setName}
                            error={errors.name}
                        />

                        <Input
                            label="Email"
                            placeholder="votre@email.com"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            error={errors.email}
                        />

                        <Input
                            label="Mot de passe"
                            placeholder="••••••••"
                            value={password}
                            onChangeText={setPassword}
                            isPassword
                            error={errors.password}
                        />

                        <Input
                            label="Confirmer le mot de passe"
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            isPassword
                            error={errors.confirmPassword}
                        />

                        <Button
                            title="S'inscrire"
                            onPress={handleRegister}
                            loading={loading}
                            style={styles.registerButton}
                        />

                        <Button
                            title="Déjà un compte ? Se connecter"
                            variant="outline"
                            onPress={() => router.push('/(auth)/login')}
                            style={styles.loginButton}
                        />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.xl,
        paddingBottom: Spacing.xl,
    },
    header: {
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    logo: {
        fontSize: 50,
        marginBottom: Spacing.sm,
    },
    title: {
        fontSize: FontSizes.xxl,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: Spacing.xs,
    },
    subtitle: {
        fontSize: FontSizes.md,
        color: Colors.textSecondary,
    },
    roleContainer: {
        marginBottom: Spacing.lg,
    },
    roleLabel: {
        fontSize: FontSizes.md,
        color: Colors.text,
        marginBottom: Spacing.sm,
        fontWeight: '500',
    },
    roleButtons: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    roleButton: {
        flex: 1,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    roleButtonActive: {
        borderColor: Colors.primary,
        backgroundColor: `${Colors.primary}20`,
    },
    roleIcon: {
        fontSize: 32,
        marginBottom: Spacing.xs,
    },
    roleButtonText: {
        fontSize: FontSizes.md,
        color: Colors.textSecondary,
        fontWeight: '500',
    },
    roleButtonTextActive: {
        color: Colors.primary,
    },
    form: {
        marginTop: Spacing.sm,
    },
    registerButton: {
        marginTop: Spacing.lg,
    },
    loginButton: {
        marginTop: Spacing.md,
    },
});
