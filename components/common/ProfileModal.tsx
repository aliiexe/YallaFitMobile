import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Modal,
    TouchableOpacity,
    TouchableWithoutFeedback,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../contexts/AuthContext';
import { Colors, Spacing, FontSizes, BorderRadius } from '../../constants/colors';

interface ProfileModalProps {
    visible: boolean;
    onClose: () => void;
}

export default function ProfileModal({ visible, onClose }: ProfileModalProps) {
    const { user, logout } = useAuth();
    const router = useRouter();

    const handleProfilePress = () => {
        onClose();
        // Navigate to profile - adjust route based on user role
        const role = user?.Role || '';
        if (role === 'Admin') {
            router.push('/(admin)/profile');
        } else if (role === 'Coach') {
            router.push('/(coach)/profile');
        } else {
            router.push('/(sportif)/profile');
        }
    };

    const handleLogout = async () => {
        onClose();
        await logout();
        router.replace('/(auth)/welcome');
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <Text style={styles.modalTitle}>Menu</Text>
                                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                                    <MaterialIcons name="close" size={24} color={Colors.text} />
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                style={styles.menuItem}
                                onPress={handleProfilePress}
                                activeOpacity={0.7}
                            >
                                <View style={styles.menuIconContainer}>
                                    <MaterialIcons name="person" size={24} color={Colors.primary} />
                                </View>
                                <Text style={styles.menuItemText}>Mon Profil</Text>
                                <MaterialIcons name="chevron-right" size={24} color={Colors.textSecondary} />
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.menuItem}
                                onPress={handleLogout}
                                activeOpacity={0.7}
                            >
                                <View style={[styles.menuIconContainer, { backgroundColor: Colors.error + '20' }]}>
                                    <MaterialIcons name="logout" size={24} color={Colors.error} />
                                </View>
                                <Text style={[styles.menuItemText, { color: Colors.error }]}>Se déconnecter</Text>
                                <MaterialIcons name="chevron-right" size={24} color={Colors.textSecondary} />
                            </TouchableOpacity>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: Colors.surface,
        borderTopLeftRadius: BorderRadius.xl,
        borderTopRightRadius: BorderRadius.xl,
        paddingTop: Spacing.lg,
        paddingBottom: Spacing.xl,
        paddingHorizontal: Spacing.lg,
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderColor: Colors.border,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.lg,
    },
    modalTitle: {
        fontSize: FontSizes.lg,
        fontWeight: '700',
        color: Colors.text,
        letterSpacing: 0.5,
    },
    closeButton: {
        padding: Spacing.xs,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.sm,
        borderRadius: BorderRadius.md,
        marginBottom: Spacing.sm,
        backgroundColor: Colors.background,
    },
    menuIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.primary + '20',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    menuItemText: {
        flex: 1,
        fontSize: FontSizes.md,
        fontWeight: '600',
        color: Colors.text,
    },
});

