import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    RefreshControl,
    TouchableOpacity,
    ActivityIndicator,
    Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { adminService } from '../../services/admin.service';
import { AdminStatsDto, RecentUserDto } from '../../types';
import AppHeader from '../../components/navigation/AppHeader';
import { Colors, Spacing, FontSizes, BorderRadius } from '../../constants/colors';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - Spacing.lg * 3) / 2;

export default function AdminDashboard() {
    const { user } = useAuth();
    const router = useRouter();
    const [stats, setStats] = useState<AdminStatsDto | null>(null);
    const [recentUsers, setRecentUsers] = useState<RecentUserDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchData = async () => {
        try {
            const [statsData, usersData] = await Promise.all([
                adminService.getStats(),
                adminService.getRecentUsers(5),
            ]);
            setStats(statsData);
            setRecentUsers(usersData);
        } catch (error) {
            console.error('Error fetching admin data:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchData();
    };

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            {/* Fixed Header with Glass Effect */}
            <View style={styles.headerContainer}>
                <AppHeader />
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={Colors.primary}
                        colors={[Colors.primary]}
                    />
                }
                showsVerticalScrollIndicator={false}
            >
                {/* Page Title */}
                <View style={styles.pageHeader}>
                    <Text style={styles.pageTitle}>TABLEAU DE BORD</Text>
                    <Text style={styles.pageSubtitle}>Vue d'ensemble de la plateforme</Text>
                </View>

                {/* New User CTA */}
                <TouchableOpacity
                    onPress={() => router.push('/(admin)/users/new')}
                    activeOpacity={0.9}
                    style={styles.ctaButton}
                >
                    <LinearGradient
                        colors={[Colors.primary, Colors.secondary]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.ctaGradient}
                    >
                        <MaterialIcons name="person-add" size={24} color="#FFFFFF" />
                        <Text style={styles.ctaText}>NOUVEL UTILISATEUR</Text>
                    </LinearGradient>
                </TouchableOpacity>

                {/* KPI Section */}
                <View style={styles.kpiSection}>
                    <Text style={styles.sectionTitle}>INDICATEURS CLÉS</Text>
                    <View style={styles.kpiGrid}>
                        <KPICard
                            icon="people"
                            title="UTILISATEURS"
                            value={stats?.totalUsers ?? 0}
                            subtitle={`+${stats?.usersLast30Days ?? 0}`}
                        />
                        <KPICard
                            icon="assignment"
                            title="PROGRAMMES"
                            value={stats?.activeEnrollments ?? 0}
                            subtitle={`+${stats?.programsLast30Days ?? 0}`}
                        />
                        <KPICard
                            icon="flash"
                            title="SÉANCES"
                            value={stats?.completedSessions ?? 0}
                            subtitle={`+${stats?.sessionsLast30Days ?? 0}`}
                        />
                        <KPICard
                            icon="trending-up"
                            title="ENGAGEMENT"
                            value={`${Math.round(stats?.engagementRate ?? 0)}%`}
                            subtitle={`${stats?.activeUsersLast30Days ?? 0} actifs`}
                        />
                        <KPICard
                            icon="star"
                            title="NUTRITION"
                            value={stats?.totalNutritionPlans ?? 0}
                            subtitle={`${stats?.activeNutritionPlans ?? 0} actifs`}
                        />
                        <KPICard
                            icon="fitness-center"
                            title="EXERCICES"
                            value={stats?.totalExercises ?? 0}
                            subtitle="Bibliothèque"
                        />
                        <KPICard
                            icon="restaurant"
                            title="ALIMENTS"
                            value={stats?.totalAliments ?? 0}
                            subtitle="Base de données"
                        />
                        <KPICard
                            icon="camera-alt"
                            title="ANALYSES"
                            value={stats?.totalPhotoAnalyses ?? 0}
                            subtitle={`${stats?.photoAnalysesLast30Days ?? 0} ce mois`}
                        />
                    </View>
                </View>

                {/* User Distribution */}
                <View style={styles.chartSection}>
                    <Text style={styles.sectionTitle}>RÉPARTITION DES UTILISATEURS</Text>
                    <View style={styles.barChart}>
                        {[
                            { label: 'Admins', value: stats?.adminCount ?? 0, color: Colors.role.admin },
                            { label: 'Coachs', value: stats?.coachCount ?? 0, color: Colors.role.coach },
                            { label: 'Sportifs', value: stats?.sportifCount ?? 0, color: Colors.role.sportif },
                        ].map((item, index) => (
                            <BarItem
                                key={index}
                                label={item.label}
                                value={item.value}
                                maxValue={Math.max(stats?.totalUsers ?? 1, 8)}
                                color={item.color}
                            />
                        ))}
                    </View>
                </View>

                {/* Program Stats */}
                <View style={styles.statsSection}>
                    <Text style={styles.sectionTitle}>STATISTIQUES PROGRAMMES</Text>
                    <View style={styles.statsGrid}>
                        <StatBox label="Total" value={stats?.totalPrograms ?? 0} />
                        <StatBox label="Publics" value={stats?.publicPrograms ?? 0} />
                        <StatBox label="Privés" value={stats?.privatePrograms ?? 0} />
                        <StatBox
                            label="Complétion"
                            value={`${Math.round(stats?.completionRate ?? 0)}%`}
                            highlight
                        />
                    </View>
                </View>

                {/* Recent Users */}
                {recentUsers.length > 0 && (
                    <View style={styles.usersSection}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>DERNIERS UTILISATEURS</Text>
                            <TouchableOpacity onPress={() => router.push('/(admin)/users')}>
                                <Text style={styles.seeAllLink}>Voir tout →</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={styles.usersList}>
                            {recentUsers.map((userItem, index) => (
                                <UserCard
                                    key={userItem.id}
                                    user={userItem}
                                    index={index}
                                    onPress={() => router.push(`/(admin)/users/${userItem.id}`)}
                                />
                            ))}
                        </View>
                    </View>
                )}

                <View style={{ height: Spacing.xxl }} />
            </ScrollView>
        </SafeAreaView>
    );
}

function KPICard({
    icon,
    title,
    value,
    subtitle,
}: {
    icon: string;
    title: string;
    value: number | string;
    subtitle: string;
}) {
    return (
        <View style={styles.kpiCard}>
            <View style={styles.kpiIconWrapper}>
                <MaterialIcons name={icon as any} size={32} color={Colors.primary} />
            </View>
            <Text style={styles.kpiValue}>{value}</Text>
            <Text style={styles.kpiTitle}>{title}</Text>
            <Text style={styles.kpiSubtitle}>{subtitle}</Text>
        </View>
    );
}

function BarItem({
    label,
    value,
    maxValue,
    color,
}: {
    label: string;
    value: number;
    maxValue: number;
    color: string;
}) {
    const height = maxValue > 0 ? Math.max((value / maxValue) * 140, 16) : 16;
    return (
        <View style={styles.barItem}>
            <Text style={styles.barValue}>{value}</Text>
            <View style={styles.barContainer}>
                <LinearGradient
                    colors={[color, color + 'DD']}
                    style={[styles.barFill, { height }]}
                />
            </View>
            <Text style={styles.barLabel}>{label}</Text>
        </View>
    );
}

function StatBox({ label, value, highlight }: { label: string; value: number | string; highlight?: boolean }) {
    return (
        <View style={[styles.statBox, highlight && styles.statBoxHighlight]}>
            <Text style={[styles.statValue, highlight && styles.statValueHighlight]}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </View>
    );
}

function UserCard({
    user,
    index,
    onPress,
}: {
    user: RecentUserDto;
    index: number;
    onPress: () => void;
}) {
    return (
        <TouchableOpacity style={styles.userCard} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.userCardContent}>
                <View style={[styles.userAvatar, { backgroundColor: getRoleColor(user.role) + '20' }]}>
                    <MaterialIcons name="person" size={24} color={getRoleColor(user.role)} />
                </View>
                <View style={styles.userInfo}>
                    <Text style={styles.userName}>{user.nomComplet}</Text>
                    <Text style={styles.userEmail}>{user.email}</Text>
                </View>
                <View style={[styles.roleTag, { backgroundColor: getRoleColor(user.role) }]}>
                    <Text style={styles.roleTagText}>{user.role}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

function getRoleColor(role: string): string {
    switch (role) {
        case 'Admin':
            return Colors.role.admin;
        case 'Coach':
            return Colors.role.coach;
        case 'Sportif':
            return Colors.role.sportif;
        default:
            return Colors.textSecondary;
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    headerContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        padding: Spacing.lg,
        paddingBottom: Spacing.xl,
    },
    pageHeader: {
        marginBottom: Spacing.xl,
        paddingTop: Spacing.sm,
    },
    pageTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: Colors.text,
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    pageSubtitle: {
        fontSize: FontSizes.md,
        color: Colors.textSecondary,
        fontWeight: '500',
        letterSpacing: 0.3,
    },
    ctaButton: {
        marginBottom: Spacing.xl,
        borderRadius: BorderRadius.lg,
        overflow: 'hidden',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    ctaGradient: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: Spacing.md + 4,
        paddingHorizontal: Spacing.lg,
    },
    ctaText: {
        color: '#FFFFFF',
        fontSize: FontSizes.md,
        fontWeight: '700',
        letterSpacing: 1,
        marginLeft: Spacing.sm,
    },
    kpiSection: {
        marginBottom: Spacing.xl,
    },
    sectionTitle: {
        fontSize: FontSizes.md,
        fontWeight: '700',
        color: Colors.text,
        letterSpacing: 1.5,
        marginBottom: Spacing.lg,
        textTransform: 'uppercase',
    },
    kpiGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    kpiCard: {
        width: CARD_WIDTH,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginBottom: Spacing.md,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    kpiIconWrapper: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: Colors.primary + '15',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    kpiValue: {
        fontSize: 32,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 4,
        letterSpacing: -1,
    },
    kpiTitle: {
        fontSize: FontSizes.xs,
        fontWeight: '700',
        color: Colors.text,
        letterSpacing: 0.5,
        marginBottom: 4,
        textTransform: 'uppercase',
    },
    kpiSubtitle: {
        fontSize: FontSizes.xs,
        color: Colors.textSecondary,
        fontWeight: '500',
    },
    chartSection: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    barChart: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        height: 200,
        paddingTop: Spacing.md,
    },
    barItem: {
        flex: 1,
        alignItems: 'center',
    },
    barContainer: {
        width: 50,
        height: 140,
        backgroundColor: Colors.background,
        borderRadius: BorderRadius.md,
        justifyContent: 'flex-end',
        marginVertical: Spacing.sm,
        overflow: 'hidden',
    },
    barFill: {
        width: '100%',
        borderRadius: BorderRadius.md,
        minHeight: 16,
    },
    barValue: {
        fontSize: FontSizes.lg,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: 8,
    },
    barLabel: {
        fontSize: FontSizes.xs,
        color: Colors.textSecondary,
        marginTop: Spacing.xs,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    statsSection: {
        marginBottom: Spacing.lg,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    statBox: {
        width: CARD_WIDTH,
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        padding: Spacing.lg,
        marginBottom: Spacing.md,
        borderWidth: 1,
        borderColor: Colors.border,
        alignItems: 'center',
    },
    statBoxHighlight: {
        borderColor: Colors.primary,
        backgroundColor: Colors.primary + '10',
    },
    statValue: {
        fontSize: 28,
        fontWeight: '800',
        color: Colors.text,
        marginBottom: Spacing.xs,
        letterSpacing: -1,
    },
    statValueHighlight: {
        color: Colors.primary,
        fontSize: 32,
    },
    statLabel: {
        fontSize: FontSizes.xs,
        color: Colors.textSecondary,
        fontWeight: '600',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    usersSection: {
        marginBottom: Spacing.lg,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    seeAllLink: {
        fontSize: FontSizes.sm,
        color: Colors.primary,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    usersList: {
        gap: Spacing.md,
    },
    userCard: {
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.lg,
        borderWidth: 1,
        borderColor: Colors.border,
        overflow: 'hidden',
    },
    userCardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
    },
    userAvatar: {
        width: 52,
        height: 52,
        borderRadius: 26,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: FontSizes.md,
        fontWeight: '700',
        color: Colors.text,
        marginBottom: 4,
        letterSpacing: 0.3,
    },
    userEmail: {
        fontSize: FontSizes.sm,
        color: Colors.textSecondary,
        fontWeight: '500',
    },
    roleTag: {
        paddingHorizontal: Spacing.md,
        paddingVertical: 6,
        borderRadius: BorderRadius.sm,
        marginLeft: Spacing.sm,
    },
    roleTagText: {
        fontSize: FontSizes.xs,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: 0.5,
    },
});
