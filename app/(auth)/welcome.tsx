import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/common/Button';
import { Colors, Spacing, FontSizes } from '../../constants/colors';

export default function Welcome() {
    const router = useRouter();

    return (
        <LinearGradient
            colors={[Colors.background, Colors.surface, Colors.background]}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.content}>
                    {/* Logo and Title */}
                    <View style={styles.header}>
                        <Text style={styles.logo}>🏋️</Text>
                        <Text style={styles.title}>YallaFit</Text>
                        <Text style={styles.subtitle}>
                            Votre coach fitness personnel{'\n'}alimenté par l'IA
                        </Text>
                    </View>

                    {/* Features */}
                    <View style={styles.features}>
                        <FeatureItem icon="💪" text="Programmes d'entraînement personnalisés" />
                        <FeatureItem icon="📊" text="Suivi de progression en temps réel" />
                        <FeatureItem icon="🍎" text="Plans nutritionnels intelligents" />
                        <FeatureItem icon="📸" text="Analyse photo des repas" />
                    </View>

                    {/* Buttons */}
                    <View style={styles.actions}>
                        <Button
                            title="Commencer"
                            onPress={() => router.push('/(auth)/register')}
                            style={styles.button}
                        />
                        <Button
                            title="Se connecter"
                            variant="outline"
                            onPress={() => router.push('/(auth)/login')}
                            style={styles.button}
                        />
                    </View>
                </View>
            </SafeAreaView>
        </LinearGradient>
    );
}

function FeatureItem({ icon, text }: { icon: string; text: string }) {
    return (
        <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>{icon}</Text>
            <Text style={styles.featureText}>{text}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    content: {
        flex: 1,
        paddingHorizontal: Spacing.lg,
        justifyContent: 'space-between',
        paddingVertical: Spacing.xxl,
    },
    header: {
        alignItems: 'center',
        marginTop: Spacing.xxl,
    },
    logo: {
        fontSize: 80,
        marginBottom: Spacing.md,
    },
    title: {
        fontSize: FontSizes.xxxl,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: Spacing.sm,
    },
    subtitle: {
        fontSize: FontSizes.lg,
        color: Colors.textSecondary,
        textAlign: 'center',
        lineHeight: 28,
    },
    features: {
        marginVertical: Spacing.xl,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        padding: Spacing.md,
        borderRadius: 12,
        marginBottom: Spacing.md,
    },
    featureIcon: {
        fontSize: 32,
        marginRight: Spacing.md,
    },
    featureText: {
        flex: 1,
        fontSize: FontSizes.md,
        color: Colors.text,
    },
    actions: {
        gap: Spacing.md,
    },
    button: {
        width: '100%',
    },
});
