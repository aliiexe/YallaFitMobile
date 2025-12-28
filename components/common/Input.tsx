import React, { useState } from 'react';
import {
    TextInput,
    View,
    Text,
    StyleSheet,
    TextInputProps,
    TouchableOpacity,
    Platform,
} from 'react-native';
import { Colors, BorderRadius, FontSizes, Spacing } from '../../constants/colors';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
    isPassword?: boolean;
}

export default function Input({
    label,
    error,
    icon,
    isPassword = false,
    ...props
}: InputProps) {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    return (
        <View style={styles.container}>
            {label ? <Text style={styles.label}>{label}</Text> : null}
            <View style={[styles.inputContainer, error ? styles.inputError : undefined]}>
                {icon ? (
                    <View style={styles.icon}>
                        {typeof icon === 'string' ? <Text>{icon}</Text> : icon}
                    </View>
                ) : null}
                <TextInput
                    style={styles.input}
                    placeholderTextColor={Colors.textSecondary}
                    secureTextEntry={isPassword && !isPasswordVisible}
                    {...props}
                />
                {isPassword ? (
                    <TouchableOpacity
                        onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                        style={styles.eyeIcon}
                    >
                        <Text style={styles.eyeText}>
                            {isPasswordVisible ? '👁️' : '👁️‍🗨️'}
                        </Text>
                    </TouchableOpacity>
                ) : null}
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: Spacing.md,
    },
    label: {
        fontSize: FontSizes.sm,
        color: Colors.text,
        marginBottom: Spacing.xs,
        fontWeight: '500',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: Colors.border,
        paddingHorizontal: Spacing.md,
    },
    inputError: {
        borderColor: Colors.error,
    },
    icon: {
        marginRight: Spacing.sm,
    },
    input: {
        flex: 1,
        color: Colors.text,
        fontSize: FontSizes.md,
        paddingVertical: Spacing.md,
        ...Platform.select({
            web: {
                outlineStyle: 'none' as any,
            },
        }),
    },
    eyeIcon: {
        padding: Spacing.sm,
    },
    eyeText: {
        fontSize: 20,
    },
    errorText: {
        color: Colors.error,
        fontSize: FontSizes.xs,
        marginTop: Spacing.xs,
    },
});
