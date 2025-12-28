import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSidebar } from '../../contexts/SidebarContext';
import { Colors, Spacing } from '../../constants/colors';

export default function SidebarButton() {
    const { openSidebar } = useSidebar();

    return (
        <TouchableOpacity onPress={openSidebar} style={styles.button}>
            <MaterialIcons name="menu" size={24} color={Colors.text} />
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.surface,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },
});

