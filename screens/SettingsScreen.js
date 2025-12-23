import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export default function SettingsScreen() {
    const { theme, toggleTheme } = useTheme();

    const isDark = theme === 'dark';

    return (
        <View style={[styles.container, isDark ? styles.darkBg : styles.lightBg]}>
            <Text style={[styles.title, isDark ? styles.darkText : styles.lightText]}>
                Settings
            </Text>

            <Text style={[styles.label, isDark ? styles.darkText : styles.lightText]}>
                Current theme: {theme}
            </Text>

            <Pressable style={styles.button} onPress={toggleTheme}>
                <Text style={styles.buttonText}>Toggle Theme</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 16, gap: 12 },
    title: { fontSize: 26, fontWeight: '800', textAlign: 'center' },
    label: { fontSize: 16, textAlign: 'center' },

    button: { backgroundColor: 'black', padding: 12, borderRadius: 10 },
    buttonText: { color: 'white', textAlign: 'center', fontWeight: '600' },

    lightBg: { backgroundColor: 'white' },
    darkBg: { backgroundColor: '#111' },
    lightText: { color: 'black' },
    darkText: { color: 'white' },
});
