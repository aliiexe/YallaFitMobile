import { Stack } from 'expo-router';
import { Colors } from '../../constants/colors';

export default function CoachLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: Colors.background },
            }}
        >
            <Stack.Screen name="dashboard" />
        </Stack>
    );
}
