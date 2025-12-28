import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuth } from '../contexts/AuthContext';
import { Colors } from '../constants/colors';

export default function Index() {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        console.log('[Index] useEffect triggered - isLoading:', isLoading, 'user:', user ? 'exists' : 'null');
        try {
            if (!isLoading) {
                if (user) {
                    console.log('[Index] User object:', JSON.stringify(user, null, 2));
                    // User should be normalized to PascalCase by auth service, but check both for safety
                    const userRole = user.Role || (user as any).role;
                    console.log('[Index] User role:', userRole);
                    
                    switch (userRole) {
                        case 'Admin':
                            console.log('[Index] Navigating to admin dashboard');
                            router.replace('/(admin)/dashboard');
                            break;
                        case 'Coach':
                            console.log('[Index] Navigating to coach dashboard');
                            router.replace('/(coach)/dashboard');
                            break;
                        case 'Sportif':
                            console.log('[Index] Navigating to sportif dashboard');
                            router.replace('/(sportif)/dashboard');
                            break;
                        default:
                            console.log('[Index] Unknown role:', userRole, '- navigating to welcome');
                            router.replace('/(auth)/welcome');
                    }
                } else {
                    console.log('[Index] No user, navigating to welcome');
                    router.replace('/(auth)/welcome');
                }
            }
        } catch (error) {
            console.error('[Index] Error in navigation logic:', error);
            router.replace('/(auth)/welcome');
        }
    }, [user, isLoading, router]);

    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color={Colors.primary} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
