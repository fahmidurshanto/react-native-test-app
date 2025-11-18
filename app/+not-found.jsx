import {Link, Stack} from "expo-router";
import { StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function NotFoundScreen() {
    return (
        <>
            <Stack.Screen options={{title: "Oops!"}} />
            <ThemedView style={styles.container}>
                <ThemedText type="title">This screen doesn't exist.</ThemedText>
                <Link href="/" style={styles.link}>
                    Go to home screen
                </Link>
            </ThemedView>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 16,
    },
    link: {
        fontSize: 18,
        color: "#1B95f6",
        backgroundColor: 'yellow',
        paddingHorizontal: 12,
        fontWeight: 'bold',
        paddingVertical: 8,
        borderRadius: 4,
        marginTop: 16,
    }

})
