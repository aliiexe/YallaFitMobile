import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, FontSizes, BorderRadius } from '../../constants/colors';

interface HeaderProps {
    title: string;
    showBack?: boolean;
    onBackPress?: () => void;
    rightButton?: {
        label: string;
        onPress: () => void;
        variant?: 'primary' | 'text';
    };
}

export default function Header({ title, showBack = true, onBackPress, rightButton }: HeaderProps) {
    const router = useRouter();

    const handleBackPress = () => {
        if (onBackPress) {
            onBackPress();
        } else {
            router.back();
        }
    };

    return (
        <View style={styles.header}>
            {showBack ? (
                <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
                    <Text style={styles.backButtonText}>←</Text>
                </TouchableOpacity>
            ) : (
                <View style={styles.backButton} />
            )}

            <Text style={styles.title} numberOfLines={1}>{title}</Text>

            {rightButton ? (
                <TouchableOpacity
                    onPress={rightButton.onPress}
                    style={[
                        styles.rightButton,
                        rightButton.variant === 'primary' && styles.rightButtonPrimary
                    ]}
                >
                    <Text style={[
                        styles.rightButtonText,
                        rightButton.variant === 'primary' && styles.rightButtonTextPrimary
                    ]}>
                        {rightButton.label}
                    </Text>
                </TouchableOpacity>
            ) : (
                <View style={styles.rightButton} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: Colors.border,
        backgroundColor: Colors.background,
    },
    backButton: {
        padding: Spacing.sm,
        minWidth: 40,
    },
    backButtonText: {
        fontSize: 24,
        color: Colors.text,
    },
    title: {
        fontSize: FontSizes.lg,
        fontWeight: 'bold',
        color: Colors.text,
        flex: 1,
        textAlign: 'center',
    },
    rightButton: {
        padding: Spacing.sm,
        minWidth: 40,
        alignItems: 'flex-end',
    },
    rightButtonPrimary: {
        backgroundColor: Colors.primary,
        borderRadius: BorderRadius.full,
        paddingHorizontal: Spacing.md,
    },
    rightButtonText: {
        fontSize: FontSizes.md,
        color: Colors.text,
        fontWeight: '600',
    },
    rightButtonTextPrimary: {
        color: Colors.text,
        fontWeight: 'bold',
    },
});
