import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/common/Button';
import SidebarButton from '../../components/navigation/SidebarButton';
import { Colors, Spacing, FontSizes } from '../../constants/colors';

export default function CoachDashboard() {
    const { user, logout } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        router.replace('/(auth)/welcome');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <SidebarButton />
                    <View style={styles.headerText}>
                        <Text style={styles.title}>Coach Dashboard</Text>
                        <Text style={styles.subtitle}>Hello</Text>
                    </View>
                </View>
                <Text style={styles.info}>Coach features coming soon...</Text>
                <Button title="Se déconnecter" onPress={handleLogout} style={styles.button} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        flex: 1,
        padding: Spacing.lg,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    headerText: {
        marginLeft: Spacing.md,
    },
    title: {
        fontSize: FontSizes.xxl,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: Spacing.sm,
    },
    subtitle: {
        fontSize: FontSizes.lg,
        color: Colors.textSecondary,
        marginBottom: Spacing.xl,
    },
    info: {
        fontSize: FontSizes.md,
        color: Colors.primary,
        marginBottom: Spacing.xl,
    },
    button: {
        width: '100%',
    },
});
