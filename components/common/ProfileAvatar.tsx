import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet, Text } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import ProfileModal from './ProfileModal';
import { Colors, BorderRadius, FontSizes } from '../../constants/colors';

interface ProfileAvatarProps {
    size?: number;
}

export default function ProfileAvatar({ size = 40 }: ProfileAvatarProps) {
    const { user } = useAuth();
    const [modalVisible, setModalVisible] = useState(false);

    // Get user's initial(s)
    const getInitials = (name: string | undefined): string => {
        if (!name) return 'U';
        const names = name.trim().split(' ');
        if (names.length >= 2) {
            return (names[0][0] + names[names.length - 1][0]).toUpperCase();
        }
        return name[0].toUpperCase();
    };

    // Get color based on role
    const getAvatarColor = (role: string | undefined): string => {
        switch (role) {
            case 'Admin':
                return Colors.role.admin;
            case 'Coach':
                return Colors.role.coach;
            case 'Sportif':
                return Colors.role.sportif;
            default:
                return Colors.primary;
        }
    };

    const initials = getInitials(user?.NomComplet);
    const avatarColor = getAvatarColor(user?.Role);

    return (
        <>
            <TouchableOpacity
                style={[
                    styles.avatar,
                    {
                        width: size,
                        height: size,
                        borderRadius: size / 2,
                        backgroundColor: avatarColor,
                    },
                ]}
                onPress={() => setModalVisible(true)}
                activeOpacity={0.8}
            >
                <Text
                    style={[
                        styles.initial,
                        {
                            fontSize: size * 0.4,
                        },
                    ]}
                >
                    {initials}
                </Text>
            </TouchableOpacity>
            <ProfileModal visible={modalVisible} onClose={() => setModalVisible(false)} />
        </>
    );
}

const styles = StyleSheet.create({
    avatar: {
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.surface,
    },
    initial: {
        color: '#FFFFFF',
        fontWeight: '700',
        letterSpacing: 0.5,
    },
});

