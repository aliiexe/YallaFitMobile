import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import SidebarButton from './SidebarButton';
import ProfileAvatar from '../common/ProfileAvatar';
import { Colors, Spacing } from '../../constants/colors';

export default function AppHeader() {
    const HeaderContent = (
        <View style={styles.header}>
            <SidebarButton />
            <View style={styles.spacer} />
            <ProfileAvatar size={40} />
        </View>
    );

    if (Platform.OS === 'ios') {
        return (
            <BlurView intensity={80} tint="dark" style={styles.blurContainer}>
                {HeaderContent}
            </BlurView>
        );
    }

    // For Android and Web, use semi-transparent background
    return (
        <View style={styles.androidHeader}>
            {HeaderContent}
        </View>
    );
}

const styles = StyleSheet.create({
    blurContainer: {
        borderBottomWidth: 1,
        borderBottomColor: Colors.border + '40',
        zIndex: 1000,
    },
    androidHeader: {
        backgroundColor: Colors.background + 'E6', // 90% opacity
        borderBottomWidth: 1,
        borderBottomColor: Colors.border + '40',
        zIndex: 1000,
        // Add shadow for depth
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.lg,
        minHeight: 64,
    },
    spacer: {
        flex: 1,
    },
});

