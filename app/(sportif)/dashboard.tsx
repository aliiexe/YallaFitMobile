import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../../components/common/Button';
import SidebarButton from '../../components/navigation/SidebarButton';
import { Colors, Spacing, FontSizes, BorderRadius } from '../../constants/colors';

export default function SportifDashboard() {
    const { user, logout } = useAuth();
    const router = useRouter();

    const handleLogout = async () => {
        await logout();
        router.replace('/(auth)/welcome');
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <SidebarButton />
                    <View style={styles.headerText}>
                        <Text style={styles.greeting}>
                            Hello, <Text style={styles.userName}>{user?.NomComplet || 'Sportif'}</Text>
                        </Text>
                    </View>
                </View>

                {/* Stats Cards */}
                <View style={styles.statsGrid}>
                    <StatCard
                        icon="🏋️"
                        title="Programmes"
                        value="0"
                        subtitle="assignés"
                    />
                    <StatCard
                        icon="✅"
                        title="Sessions"
                        value="0"
                        subtitle="complétées"
                    />
                    <StatCard
                        icon="🔥"
                        title="Calories"
                        value="0"
                        subtitle="cette semaine"
                    />
                    <StatCard
                        icon="⏱️"
                        title="Streak"
                        value="0"
                        subtitle="jours"
                    />
                </View>

                {/* Current Program */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Programme Actuel</Text>
                    <View style={styles.card}>
                        <Text style={styles.emptyText}>
                            Aucun programme assigné pour le moment
                        </Text>
                        <Button
                            title="Explorer les programmes"
                            variant="outline"
                            onPress={() => {
                                // Will navigate to programs screen
                            }}
                            style={styles.cardButton}
                        />
                    </View>
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Actions Rapides</Text>
                    <View style={styles.actionsGrid}>
                        <ActionButton
                            icon="💪"
                            title="Commencer une session"
                            onPress={() => { }}
                        />
                        <ActionButton
                            icon="📸"
                            title="Analyser un repas"
                            onPress={() => { }}
                        />
                        <ActionButton
                            icon="📊"
                            title="Voir la progression"
                            onPress={() => { }}
                        />
                        <ActionButton
                            icon="🍎"
                            title="Plan nutritionnel"
                            onPress={() => { }}
                        />
                    </View>
                </View>

                {/* Logout Button */}
                <Button
                    title="Se déconnecter"
                    variant="danger"
                    onPress={handleLogout}
                    style={styles.logoutButton}
                />

                {/* Test Info */}
                <View style={styles.testInfo}>
                    <Text style={styles.testText}>
                        ✅ Authentification fonctionnelle!
                    </Text>
                    <Text style={styles.testText}>
                        Role: {user?.Role}
                    </Text>
                    <Text style={styles.testText}>
                        Email: {user?.email}
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

function StatCard({ icon, title, value, subtitle }: any) {
    return (
        <View style={styles.statCard}>
            <Text style={styles.statIcon}>{icon}</Text>
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statTitle}>{title}</Text>
            <Text style={styles.statSubtitle}>{subtitle}</Text>
        </View>
    );
}

function ActionButton({ icon, title, onPress }: any) {
    return (
        <TouchableOpacity style={styles.actionButton} onPress={onPress}>
            <Text style={styles.actionIcon}>{icon}</Text>
            <Text style={styles.actionTitle}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        padding: Spacing.lg,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    headerText: {
        marginLeft: Spacing.md,
        flex: 1,
    },
    greeting: {
        fontSize: FontSizes.md,
        color: Colors.textSecondary,
    },
    userName: {
        fontSize: FontSizes.xl,
        fontWeight: 'bold',
        color: Colors.text,
    },
    profileButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileIcon: {
        fontSize: 24,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
        marginBottom: Spacing.xl,
    },
    statCard: {
        flex: 1,
        minWidth: '45%',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        alignItems: 'center',
    },
    statIcon: {
        fontSize: 32,
        marginBottom: Spacing.xs,
    },
    statValue: {
        fontSize: FontSizes.xl,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    statTitle: {
        fontSize: FontSizes.sm,
        color: Colors.text,
        fontWeight: '600',
    },
    statSubtitle: {
        fontSize: FontSizes.xs,
        color: Colors.textSecondary,
    },
    section: {
        marginBottom: Spacing.xl,
    },
    sectionTitle: {
        fontSize: FontSizes.lg,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: Spacing.md,
    },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.lg,
    },
    emptyText: {
        fontSize: FontSizes.md,
        color: Colors.textSecondary,
        textAlign: 'center',
        marginBottom: Spacing.md,
    },
    cardButton: {
        marginTop: Spacing.sm,
    },
    actionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
    },
    actionButton: {
        flex: 1,
        minWidth: '45%',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    actionIcon: {
        fontSize: 32,
        marginBottom: Spacing.xs,
    },
    actionTitle: {
        fontSize: FontSizes.sm,
        color: Colors.text,
        textAlign: 'center',
    },
    logoutButton: {
        marginTop: Spacing.lg,
    },
    testInfo: {
        marginTop: Spacing.xl,
        padding: Spacing.md,
        backgroundColor: Colors.success + '20',
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.success,
    },
    testText: {
        color: Colors.success,
        fontSize: FontSizes.sm,
        marginBottom: Spacing.xs,
    },
});
