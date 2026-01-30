import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';

import icon from './assets/tortuga_angonoka.jpg';

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>

        <View style={styles.headerContainer}>
          <Text style={styles.textTitle}>Tortuga Angonoka</Text>
          <View style={styles.peligroContainer}>
            <Text style={styles.textPeligro}>⚠️ En Peligro Crítico</Text>
          </View>
        </View>

        <View style={styles.imageContainer}>
          <Image source={icon} style={styles.image} />
        </View>

        <View style={styles.descriptionContainer}>
          <Text style={styles.textDescription}>La tortuga Angonoka, también conocida como tortuga de reja (Ploughshare tortoise),
            es una joya biológica única. Es famosa por su imponente caparazón abombado y su comportamiento distintivo,
            pero lamentablemente se encuentra al borde de la desaparición definitiva.</Text>
        </View>

        <View style={styles.situacionActualContainer}>
          <Text style={styles.titleSituacionActual}>Situación Actual</Text>
          <Text style={styles.textSituacionActual}>- Población: Se estima que quedan menos de 400 ejemplares en libertad (algunos censos sugieren que incluso menos de 200).</Text>
          <Text style={styles.textSituacionActual}>- Hábitat único: Solo vive en un área minúscula del noroeste de Madagascar, específicamente en los bosques secos alrededor de la Bahía de Baly.</Text>
          <Text style={styles.textSituacionActual}>- Estado: Se considera "funcionalmente extinta" en muchas zonas, lo que significa que la población es tan baja que su capacidad de reproducirse naturalmente es casi nula.</Text>
        </View>

        <View style={styles.porqueContainer}>
          <Text style={styles.titlePorque}>¿Por qué está en peligro de extinción?</Text>
          <Text style={styles.textPorque}>- Tráfico Ilegal de Mascotas: Debido a su belleza y rareza, es altamente codiciada en el mercado negro asiático y europeo. Un solo ejemplar adulto puede llegar a costar decenas de miles de dólares.</Text>
          <Text style={styles.textPorque}>- Pérdida de Hábitat: Los incendios provocados para crear zonas de pastoreo para el ganado y la deforestación han fragmentado su pequeño hogar.</Text>
          <Text style={styles.textPorque}>- Lenta Madurez: Tardan 15 años en alcanzar la edad reproductiva. Esto significa que cada tortuga robada o muerta es una pérdida devastadora para la recuperación de la especie.</Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFBA',
    paddingTop: 70,
  },
  scrollContent: {
    paddingHorizontal: 25,
    paddingBottom: 40,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  textTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2E5C38',
    textAlign: 'center',
    marginBottom: 8,
  },
  peligroContainer: {
    backgroundColor: '#FFEBEE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FFCDD2',
  },
  textPeligro: {
    color: '#D32F2F',
    fontWeight: 'bold',
    fontSize: 20,
  },
  imageContainer: {
    borderRadius: 16,
    padding: 10,
    marginBottom: 10,
  },
  image: {
    width: "100%",
    height: "220",
    borderRadius: 12,
    resizeMode: 'cover',
  },
  descriptionContainer: {
    padding: 18,
    height: 'auto',
    width: '100%',
  },
  textDescription: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    fontFamily: 'open sans',
    textAlign: 'justify',
    padding: 20,
    lineHeight: 22,
    marginBottom: 10,
  },
  situacionActualContainer: {
    backgroundColor: '#F5E6D3',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  titleSituacionActual: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5D4037',
    fontFamily: 'rhoza one',
    textAlign: 'center',
    padding: 10,
  },
  textSituacionActual: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3E2723',
    fontFamily: 'open sans',
    textAlign: 'justify',
    padding: 20,
  },
  porqueContainer: {
    backgroundColor: '#F5E6D3',
    borderRadius: 16,
    padding: 20,
    marginBottom: 10,
  },
  titlePorque: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#5D4037',
    fontFamily: 'rhoza one',
    textAlign: 'center',
    padding: 20,
  },
  textPorque: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3E2723',
    fontFamily: 'open sans',
    textAlign: 'justify',
    padding: 20,
  }
});
