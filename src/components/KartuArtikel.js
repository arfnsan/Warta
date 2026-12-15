import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WARNA } from "@/constants/warna";

export default function KartuArtikel({ artikel, disukai, onTekanSuka }) {
    const populer = artikel.reactions.likes > 1000;

    return (
        <View style={styles.kartu}>
            {/* Bagian atas: Avatar penulis & label Populer */}
            <View style={styles.barisAtas}>
                <View style={styles.penulis}>
                    <Image
                        source={{
                            uri: `https://dummyjson.com/icon/${artikel.userId}/64`,
                        }}
                        style={styles.avatar}
                    />
                    <Text style={styles.namaPenulis}>
                        Penulis #{artikel.userId}
                    </Text>
                </View>

                {populer && (
                    <View style={styles.labelPopuler}>
                        <Text style={styles.teksPopuler}>Populer</Text>
                    </View>
                )}
            </View>

            {/* Judul & cuplikan isi artikel */}
            <Text style={styles.judul} numberOfLines={2}>
                {artikel.title}
            </Text>
            <Text style={styles.isi} numberOfLines={3}>
                {artikel.body}
            </Text>

            {/* Daftar tag */}
            <View style={styles.daftarTag}>
                {artikel.tags.map((tag) => (
                    <Text key={tag} style={styles.tag}>
                        #{tag}
                    </Text>
                ))}
            </View>

            {/* Bagian bawah: Jumlah suka & jumlah dilihat */}
            <View style={styles.barisBawah}>
                <Pressable
                    style={styles.itemStat}
                    onPress={onTekanSuka}
                    hitSlop={8}
                >
                    <Ionicons
                        name={disukai ? "heart" : "heart-outline"}
                        size={18}
                        color={disukai ? WARNA.favorit : WARNA.teksRedup}
                    />
                    <Text
                        style={[
                            styles.teksStat,
                            disukai && styles.teksSukaAktif,
                        ]}
                    >
                        {artikel.reactions.likes + (disukai ? 1 : 0)}
                    </Text>
                </Pressable>
                <View style={styles.itemStat}>
                    <Ionicons
                        name="eye-outline"
                        size={16}
                        color={WARNA.teksRedup}
                    />
                    <Text style={styles.teksStat}>{artikel.views}</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    kartu: {
        backgroundColor: WARNA.kartu,
        borderRadius: 16,
        padding: 16,
        marginBottom: 14,
        boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.08)",
        gap: 10,
    },
    barisAtas: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    penulis: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: WARNA.latarGambar,
    },
    namaPenulis: {
        fontSize: 13,
        fontWeight: "600",
        color: WARNA.teksRedup,
    },
    labelPopuler: {
        backgroundColor: WARNA.favorit,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 999,
    },
    teksPopuler: {
        fontSize: 11,
        fontWeight: "bold",
        color: WARNA.kartu,
    },
    judul: {
        fontSize: 16,
        fontWeight: "bold",
        color: WARNA.teks,
        lineHeight: 22,
    },
    isi: {
        fontSize: 14,
        color: WARNA.teksRedup,
        lineHeight: 20,
    },
    daftarTag: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 6,
    },
    tag: {
        fontSize: 12,
        fontWeight: "600",
        color: WARNA.utama,
        backgroundColor: WARNA.utamaMuda,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    barisBawah: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
        paddingTop: 6,
        borderTopWidth: 1,
        borderTopColor: WARNA.garis,
    },
    itemStat: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    teksStat: {
        fontSize: 13,
        color: WARNA.teksRedup,
    },
    teksSukaAktif: {
        color: WARNA.favorit,
        fontWeight: "600",
    },
});
