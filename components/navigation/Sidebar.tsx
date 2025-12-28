import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Modal,
    Animated,
    Dimensions,
    TouchableWithoutFeedback,
    Platform,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { useRouter, usePathname } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import { Colors, Spacing, FontSizes, BorderRadius } from '../../constants/colors';
import Button from '../common/Button';

interface MenuItem {
    id: string;
    label: string;
    icon: keyof typeof MaterialIcons.glyphMap;
    route: string;
    roles?: string[]; // If undefined, available to all roles
}

const menuItems: MenuItem[] = [
    // Common menu items
    {
        id: 'dashboard',
        label: 'Tableau de bord',
        icon: 'dashboard',
        route: '/(admin)/dashboard',
        roles: ['Admin'],
    },
    {
        id: 'dashboard-coach',
        label: 'Tableau de bord',
        icon: 'dashboard',
        route: '/(coach)/dashboard',
        roles: ['Coach'],
    },
    {
        id: 'dashboard-sportif',
        label: 'Tableau de bord',
        icon: 'dashboard',
        route: '/(sportif)/dashboard',
        roles: ['Sportif'],
    },
    // Admin only
    {
        id: 'users',
        label: 'Utilisateurs',
        icon: 'people',
        route: '/(admin)/users',
        roles: ['Admin'],
    },
    {
        id: 'programs-admin',
        label: 'Programmes',
        icon: 'assignment',
        route: '/(admin)/programs',
        roles: ['Admin'],
    },
    {
        id: 'exercises-admin',
        label: 'Exercices',
        icon: 'fitness-center',
        route: '/(admin)/exercises',
        roles: ['Admin'],
    },
    // Coach only
    {
        id: 'athletes',
        label: 'Athlètes',
        icon: 'people-outline',
        route: '/(coach)/athletes',
        roles: ['Coach'],
    },
    {
        id: 'programs-coach',
        label: 'Mes Programmes',
        icon: 'assignment',
        route: '/(coach)/programs',
        roles: ['Coach'],
    },
    // Sportif only
    {
        id: 'my-programs',
        label: 'Mes Programmes',
        icon: 'assignment',
        route: '/(sportif)/programs',
        roles: ['Sportif'],
    },
    {
        id: 'training',
        label: 'Entraînements',
        icon: 'fitness-center',
        route: '/(sportif)/training',
        roles: ['Sportif'],
    },
    {
        id: 'nutrition',
        label: 'Nutrition',
        icon: 'restaurant',
        route: '/(sportif)/nutrition',
        roles: ['Sportif'],
    },
    {
        id: 'progress',
        label: 'Progression',
        icon: 'trending-up',
        route: '/(sportif)/progress',
        roles: ['Sportif'],
    },
];

export default function Sidebar() {
    const { isOpen, closeSidebar } = useSidebar();
    const { user, logout } = useAuth();
    const router = useRouter();
    const pathname = usePathname();
    const slideAnim = useRef(new Animated.Value(Dimensions.get('window').width * 0.75)).current;
    const backdropOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        if (isOpen) {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(backdropOpacity, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: Dimensions.get('window').width * 0.75,
                    duration: 250,
                    useNativeDriver: true,
                }),
                Animated.timing(backdropOpacity, {
                    toValue: 0,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start();
        }
    }, [isOpen]);

    // Filter menu items based on user role
    const filteredMenuItems = menuItems.filter(
        (item) => !item.roles || item.roles.includes(user?.Role || '')
    );

    const handleNavigate = (route: string) => {
        router.push(route as any);
        closeSidebar();
    };

    const handleLogout = async () => {
        await logout();
        closeSidebar();
        router.replace('/(auth)/welcome');
    };

    const getRoleDisplayName = (role: string) => {
        switch (role) {
            case 'Admin':
                return 'Admin';
            case 'Coach':
                return 'Coach';
            case 'Sportif':
                return 'Sportif';
            default:
                return 'Utilisateur';
        }
    };

    const SidebarContent = (
        <View style={styles.sidebarContent}>
                    <View style={styles.header}>
                        <View style={styles.logoContainer}>
                            <Text style={styles.logo}>🏋️</Text>
                            <Text style={styles.logoText}>YallaFit</Text>
                        </View>
                        <TouchableOpacity onPress={closeSidebar} style={styles.closeButton}>
                            <MaterialIcons name="close" size={24} color={Colors.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
                        {filteredMenuItems.map((item) => {
                            // Check if current pathname matches the route or starts with it
                            const isActive = pathname === item.route || pathname.startsWith(item.route + '/');
                            return (
                                <TouchableOpacity
                                    key={item.id}
                                    style={[styles.menuItem, isActive && styles.menuItemActive]}
                                    onPress={() => handleNavigate(item.route)}
                                >
                                    <MaterialIcons
                                        name={item.icon}
                                        size={24}
                                        color={isActive ? Colors.primary : Colors.textSecondary}
                                    />
                                    <Text
                                        style={[
                                            styles.menuItemText,
                                            isActive && styles.menuItemTextActive,
                                        ]}
                                    >
                                        {item.label}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </ScrollView>

                    <View style={styles.footer}>
                        <View style={styles.profileSection}>
                            <View style={styles.avatar}>
                                <MaterialIcons name="person" size={24} color={Colors.text} />
                            </View>
                            <View style={styles.profileInfo}>
                                <Text style={styles.profileName}>{user?.NomComplet || 'Utilisateur'}</Text>
                                <Text style={styles.profileRole}>
                                    {getRoleDisplayName(user?.Role || '')}
                                </Text>
                            </View>
                        </View>
                        <Button
                            title="Se déconnecter"
                            variant="danger"
                            onPress={handleLogout}
                            style={styles.logoutButton}
                        />
                    </View>
                </View>
    );

    return (
        <Modal
            visible={isOpen}
            transparent
            animationType="none"
            onRequestClose={closeSidebar}
        >
            <View style={styles.container}>
                <TouchableWithoutFeedback onPress={closeSidebar}>
                    <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]} />
                </TouchableWithoutFeedback>
                <Animated.View
                    style={[
                        styles.sidebar,
                        {
                            transform: [{ translateX: slideAnim }],
                        },
                    ]}
                >
                    {Platform.OS === 'ios' ? (
                        <BlurView intensity={100} tint="dark" style={styles.blurSidebar}>
                            {SidebarContent}
                        </BlurView>
                    ) : (
                        <View style={styles.androidSidebar}>
                            {SidebarContent}
                        </View>
                    )}
                </Animated.View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
    },
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    sidebar: {
        width: Dimensions.get('window').width * 0.75,
        maxWidth: 320,
        overflow: 'hidden',
    },
    blurSidebar: {
        flex: 1,
        borderRightWidth: 1,
        borderRightColor: Colors.border + '40',
    },
    androidSidebar: {
        flex: 1,
        backgroundColor: Colors.surface + 'F0', // ~94% opacity
        borderRightWidth: 1,
        borderRightColor: Colors.border + '40',
        // Add shadow for depth
        shadowColor: '#000',
        shadowOffset: { width: 4, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    sidebarContent: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border + '40',
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logo: {
        fontSize: 32,
        marginRight: Spacing.sm,
    },
    logoText: {
        fontSize: FontSizes.xl,
        fontWeight: 'bold',
        color: Colors.text,
    },
    closeButton: {
        padding: Spacing.xs,
    },
    menuContainer: {
        flex: 1,
        paddingVertical: Spacing.md,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        marginHorizontal: Spacing.sm,
        marginVertical: 2,
        borderRadius: BorderRadius.md,
    },
    menuItemActive: {
        backgroundColor: `${Colors.primary}20`,
    },
    menuItemText: {
        fontSize: FontSizes.md,
        color: Colors.textSecondary,
        marginLeft: Spacing.md,
    },
    menuItemTextActive: {
        color: Colors.primary,
        fontWeight: '600',
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: Colors.border + '40',
        padding: Spacing.lg,
    },
    profileSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: Colors.card,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        fontSize: FontSizes.md,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: 2,
    },
    profileRole: {
        fontSize: FontSizes.sm,
        color: Colors.textSecondary,
    },
    logoutButton: {
        width: '100%',
    },
});

