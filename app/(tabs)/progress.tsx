import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { TrendingUp, Award, Target, Flame } from 'lucide-react-native';
import { COLORS } from '@/constants/colors';
import { MODULES } from '@/constants/modules';

export default function ProgressScreen() {
  const totalProgress = Math.round(
    MODULES.reduce((acc, module) => acc + module.progress, 0) / MODULES.length
  );

  const stats = [
    { label: 'Modules complétés', value: '2/7', icon: '📚' },
    { label: 'Exercices terminés', value: '15', icon: '💪' },
    { label: 'Jeux joués', value: '23', icon: '🎮' },
    { label: 'Temps total', value: '8h 30m', icon: '⏱️' },
  ];

  const achievements = [
    {
      id: 1,
      title: 'Observateur Attentif',
      description: 'Complète le Module 1: Observation',
      icon: '👁️',
      unlocked: false,
      progress: 60,
    },
    {
      id: 2,
      title: 'Lecteur de Corps',
      description: 'Complète le Module 2: Langage du Corps',
      icon: '🕴️',
      unlocked: false,
      progress: 30,
    },
    {
      id: 3,
      title: 'Maître de la Mémoire',
      description: 'Mémorise 20 éléments dans ton palais mental',
      icon: '🧠',
      unlocked: true,
      progress: 100,
    },
    {
      id: 4,
      title: 'Intuition Aiguisée',
      description: 'Obtiens 90% ou plus à Intuition Pulse',
      icon: '✨',
      unlocked: true,
      progress: 100,
    },
    {
      id: 5,
      title: 'Série Gagnante',
      description: 'Joue 7 jours d\'affilée',
      icon: '🔥',
      unlocked: false,
      progress: 71,
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ma Progression</Text>
        <Text style={styles.headerSubtitle}>
          Continue ton parcours vers la maîtrise
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.overallProgressCard}>
          <View style={styles.progressCircleContainer}>
            <View style={styles.progressCircle}>
              <Text style={styles.progressPercentage}>{totalProgress}%</Text>
              <Text style={styles.progressLabel}>Complété</Text>
            </View>
          </View>
          <View style={styles.progressInfo}>
            <Text style={styles.progressTitle}>Progression Globale</Text>
            <Text style={styles.progressDescription}>
              Tu es sur la bonne voie pour devenir un mentaliste accompli!
            </Text>
            <View style={styles.streakContainer}>
              <Flame size={20} color={COLORS.accent} strokeWidth={2} />
              <Text style={styles.streakText}>5 jours d'affilée 🔥</Text>
            </View>
          </View>
        </View>

        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Progression par Module</Text>
        <View style={styles.modulesProgress}>
          {MODULES.map((module) => (
            <View key={module.id} style={styles.moduleProgressCard}>
              <View style={styles.moduleProgressHeader}>
                <Text style={styles.moduleProgressTitle}>{module.title}</Text>
                <Text style={styles.moduleProgressPercentage}>
                  {module.progress}%
                </Text>
              </View>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${module.progress}%` },
                  ]}
                />
              </View>
              <Text style={styles.moduleProgressStatus}>
                {module.progress === 0
                  ? 'Non commencé'
                  : module.progress === 100
                    ? 'Complété ✓'
                    : 'En cours...'}
              </Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Badges & Achievements</Text>
        <View style={styles.achievementsContainer}>
          {achievements.map((achievement) => (
            <View
              key={achievement.id}
              style={[
                styles.achievementCard,
                !achievement.unlocked && styles.achievementLocked,
              ]}>
              <View style={styles.achievementHeader}>
                <Text
                  style={[
                    styles.achievementIcon,
                    !achievement.unlocked && styles.achievementIconLocked,
                  ]}>
                  {achievement.icon}
                </Text>
                <View style={styles.achievementInfo}>
                  <Text
                    style={[
                      styles.achievementTitle,
                      !achievement.unlocked && styles.textLocked,
                    ]}>
                    {achievement.title}
                  </Text>
                  <Text
                    style={[
                      styles.achievementDescription,
                      !achievement.unlocked && styles.textLocked,
                    ]}>
                    {achievement.description}
                  </Text>
                </View>
                {achievement.unlocked && (
                  <View style={styles.unlockedBadge}>
                    <Award size={20} color={COLORS.primary} strokeWidth={2} />
                  </View>
                )}
              </View>
              {!achievement.unlocked && (
                <View style={styles.achievementProgressContainer}>
                  <View style={styles.progressBar}>
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${achievement.progress}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.achievementProgressText}>
                    {achievement.progress}%
                  </Text>
                </View>
              )}
            </View>
          ))}
        </View>

        <View style={styles.motivationCard}>
          <Target size={32} color={COLORS.primary} strokeWidth={1.5} />
          <Text style={styles.motivationTitle}>Continue comme ça!</Text>
          <Text style={styles.motivationText}>
            Tu as fait d'excellents progrès. Pratique régulièrement pour
            maîtriser l'art du mentalisme.
          </Text>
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
  overallProgressCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressCircleContainer: {
    marginRight: 20,
  },
  progressCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 8,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressPercentage: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.primary,
  },
  progressLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  progressInfo: {
    flex: 1,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  progressDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginLeft: 8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '47%',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 16,
  },
  modulesProgress: {
    gap: 12,
    marginBottom: 32,
  },
  moduleProgressCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  moduleProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  moduleProgressTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
  },
  moduleProgressPercentage: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
  progressBar: {
    height: 8,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  moduleProgressStatus: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  achievementsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  achievementCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  achievementLocked: {
    borderColor: COLORS.border,
    opacity: 0.6,
  },
  achievementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementIcon: {
    fontSize: 40,
    marginRight: 16,
  },
  achievementIconLocked: {
    opacity: 0.5,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 4,
  },
  achievementDescription: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  textLocked: {
    opacity: 0.7,
  },
  unlockedBadge: {
    width: 36,
    height: 36,
    backgroundColor: COLORS.primary + '20',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  achievementProgressText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    marginLeft: 8,
    minWidth: 40,
  },
  motivationCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 24,
  },
  motivationTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 16,
    marginBottom: 8,
  },
  motivationText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
