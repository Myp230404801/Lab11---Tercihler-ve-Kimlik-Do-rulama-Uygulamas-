import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
    const { user, logout } = useAuth();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Welcome, {user?.username}</Text>

            <Pressable style={styles.button} onPress={() => navigation.navigate('Settings')}>
                <Text style={styles.buttonText}>Go to Settings</Text>
            </Pressable>

            <Pressable style={[styles.button, styles.outline]} onPress={logout}>
                <Text style={[styles.buttonText, styles.outlineText]}>Logout</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 16, gap: 12 },
    title: { fontSize: 22, fontWeight: '700', textAlign: 'center' },
    button: { backgroundColor: 'black', padding: 12, borderRadius: 10 },
    buttonText: { color: 'white', textAlign: 'center', fontWeight: '600' },
    outline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: 'black' },
    outlineText: { color: 'black' },
});
