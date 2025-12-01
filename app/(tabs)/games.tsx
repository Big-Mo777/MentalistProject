import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Eye, Volume2, Zap, Trophy, ArrowRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '@/constants/colors';

const GAMES = [
  {
    id: 'intuition-pulse',
    title: 'Intuition Pulse',
    description: 'Devine l\'émotion dominante à partir de vidéos silencieuses',
    icon: Eye,
    color: COLORS.primary,
    difficulty: 'Débutant',
    badge: '🎯',
  },
  {
    id: 'ton-regard',
    title: 'Ton & Regard',
    description: 'Analyse le ton de voix et le regard pour détecter les émotions',
    icon: Volume2,
    color: COLORS.secondary,
    difficulty: 'Intermédiaire',
    badge: '👁️',
  },
  {
    id: 'visages-flash',
    title: 'Visages Flash',
    description: 'Identifie rapidement les micro-expressions faciales',
    icon: Zap,
    color: COLORS.accent,
    difficulty: 'Avancé',
    badge: '⚡',
  },
];

export default function GamesScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jeux & Challenges</Text>
        <Text style={styles.headerSubtitle}>
          Entraîne-toi de manière ludique et gamifiée
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Trophy size={32} color={COLORS.primary} strokeWidth={1.5} />
            <Text style={styles.statValue}>127</Text>
            <Text style={styles.statLabel}>Points totaux</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statBadge}>🏆</Text>
            <Text style={styles.statValue}>8</Text>
            <Text style={styles.statLabel}>Badges débloqués</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statBadge}>🔥</Text>
            <Text style={styles.statValue}>5</Text>
            <Text style={styles.statLabel}>Jours d'affilée</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Jeux disponibles</Text>

        {GAMES.map((game) => {
          const IconComponent = game.icon;
          return (
            <TouchableOpacity
              key={game.id}
              style={styles.gameCard}
              onPress={() => router.push(`/game/${game.id}` as any)}>
              <View style={styles.gameHeader}>
                <View
                  style={[
                    styles.gameIconContainer,
                    { backgroundColor: game.color + '20' },
                  ]}>
                  <IconComponent
                    size={32}
                    color={game.color}
                    strokeWidth={1.5}
                  />
                </View>
                <View style={styles.gameInfo}>
                  <View style={styles.gameTitleRow}>
                    <Text style={styles.gameTitle}>{game.title}</Text>
                    <Text style={styles.gameBadge}>{game.badge}</Text>
                  </View>
                  <Text style={styles.gameDescription}>
                    {game.description}
                  </Text>
                  <View style={styles.gameMeta}>
                    <View style={styles.difficultyBadge}>
                      <Text style={styles.difficultyText}>
                        {game.difficulty}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
              <View style={styles.gameFooter}>
                <Text style={styles.playText}>Jouer maintenant</Text>
                <ArrowRight size={20} color={COLORS.primary} strokeWidth={2} />
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={styles.challengeSection}>
          <Text style={styles.sectionTitle}>Challenge du jour 🎯</Text>
          <View style={styles.challengeCard}>
            <Text style={styles.challengeTitle}>
              Observe 10 micro-expressions
            </Text>
            <Text style={styles.challengeDescription}>
              Identifie correctement 10 micro-expressions faciales en moins de
              2 minutes
            </Text>
            <View style={styles.challengeProgress}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: '60%' }]} />
              </View>
              <Text style={styles.progressText}>6/10</Text>
            </View>
            <TouchableOpacity style={styles.challengeButton}>
              <Text style={styles.challengeButtonText}>
                Continuer le challenge
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 8,
  },
  statsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statItem: {
    alignItems: 'center',
  },
  statBadge: {
    fontSize: 32,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: COLORS.border,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 16,
  },
  gameCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  gameHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  gameIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  gameInfo: {
    flex: 1,
  },
  gameTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  gameTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
  },
  gameBadge: {
    fontSize: 24,
    marginLeft: 8,
  },
  gameDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  gameMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  difficultyBadge: {
    backgroundColor: COLORS.surfaceLight,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  gameFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  playText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.primary,
  },
  challengeSection: {
    marginTop: 24,
  },
  challengeCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  challengeTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  challengeDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 16,
  },
  challengeProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 4,
    overflow: 'hidden',
    marginRight: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  challengeButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  challengeButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.background,
  },
});
