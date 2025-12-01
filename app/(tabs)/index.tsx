import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Sparkles, Gamepad2, BookOpen, TrendingUp } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '@/constants/colors';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={[COLORS.primary, COLORS.primaryDark, COLORS.background]}
        style={styles.heroSection}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}>
        <View style={styles.heroContent}>
          <Sparkles size={64} color={COLORS.text} strokeWidth={1.5} />
          <Text style={styles.heroTitle}>Deviens Mentaliste</Text>
          <Text style={styles.heroSubtitle}>
            Développe tes capacités d'observation, d'intuition et de lecture mentale
          </Text>
          <TouchableOpacity
            style={styles.heroButton}
            onPress={() => router.push('/modules' as any)}>
            <Text style={styles.heroButtonText}>Commencer</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Accès rapide</Text>

        <View style={styles.quickAccessGrid}>
          <TouchableOpacity
            style={styles.quickAccessCard}
            onPress={() => router.push('/modules' as any)}>
            <View style={styles.quickAccessIconContainer}>
              <BookOpen size={32} color={COLORS.primary} strokeWidth={1.5} />
            </View>
            <Text style={styles.quickAccessTitle}>Modules</Text>
            <Text style={styles.quickAccessDesc}>7 modules interactifs</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAccessCard}
            onPress={() => router.push('/games' as any)}>
            <View style={styles.quickAccessIconContainer}>
              <Gamepad2 size={32} color={COLORS.secondary} strokeWidth={1.5} />
            </View>
            <Text style={styles.quickAccessTitle}>Jeux</Text>
            <Text style={styles.quickAccessDesc}>Entraîne-toi</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAccessCard}
            onPress={() => router.push('/progress' as any)}>
            <View style={styles.quickAccessIconContainer}>
              <TrendingUp size={32} color={COLORS.success} strokeWidth={1.5} />
            </View>
            <Text style={styles.quickAccessTitle}>Progression</Text>
            <Text style={styles.quickAccessDesc}>Suis tes progrès</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAccessCard}
            onPress={() => router.push('/journal' as any)}>
            <View style={styles.quickAccessIconContainer}>
              <Sparkles size={32} color={COLORS.accent} strokeWidth={1.5} />
            </View>
            <Text style={styles.quickAccessTitle}>Journal</Text>
            <Text style={styles.quickAccessDesc}>Notes & insights</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.motivationCard}>
          <Text style={styles.motivationTitle}>💡 Citation du jour</Text>
          <Text style={styles.motivationQuote}>
            "L'observation est la clé de tous les mystères. Un mentaliste ne devine pas, il observe."
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  heroSection: {
    paddingTop: 80,
    paddingBottom: 60,
    paddingHorizontal: 24,
  },
  heroContent: {
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 20,
    textAlign: 'center',
    letterSpacing: 1,
  },
  heroSubtitle: {
    fontSize: 16,
    color: COLORS.text,
    marginTop: 12,
    textAlign: 'center',
    opacity: 0.9,
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  heroButton: {
    backgroundColor: COLORS.background,
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 30,
    marginTop: 32,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  heroButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 0.5,
  },
  content: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 20,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  quickAccessCard: {
    width: '47%',
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  quickAccessIconContainer: {
    width: 64,
    height: 64,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  quickAccessTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  quickAccessDesc: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  motivationCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 24,
    marginTop: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  motivationTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  motivationQuote: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
    fontStyle: 'italic',
  },
});
