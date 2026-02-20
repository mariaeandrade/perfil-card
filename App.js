import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        
        <Image
          source={require("./assets/eu.png")}
          style={styles.fotoPerfil}
        />

        <Text style={styles.nome}>Duda Andrade</Text>
        <Text style={styles.escrita}>Full Stack Developer</Text>

        <View style={styles.row}>
          <View style={[styles.iconContainer]}>
            <AntDesign name="github" size={24} color="black" />
          </View>

          <View style={[styles.iconContainer,]}>
            <AntDesign name="linkedin" size={24} color="black" />
          </View>

          <View style={[styles.iconContainer, ]}>
            <MaterialIcons name="email" size={24} color="black" />
          </View>
        </View>
        
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#282938",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 30,
    padding: 40,
    alignItems: "center", 
  },
  fotoPerfil: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  nome: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1c1e21",
  },
  escrita: {
    fontSize: 16,
    color: "#65676b",
    marginBottom: 30,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
  iconContainer: {
    width: 50,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
  }
});