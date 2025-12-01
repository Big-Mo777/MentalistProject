import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Eye, User, Brain, MessageCircle, Sparkles, Zap, Star } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '@/constants/colors';
import { MODULES } from '@/constants/modules';

const ICON_MAP: Record<string, any> = {
  eye: Eye,
  user: User,
  brain: Brain,
  'message-circle': MessageCircle,
  sparkles: Sparkles,
  zap: Zap,
  star: Star,
};

export default function ModulesScreen() {
  const router = useRouter();

  const getIconComponent = (iconName: string) => {
    return ICON_MAP[iconName] || Eye;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Modules de Formation</Text>
        <Text style={styles.headerSubtitle}>
          7 modules pour maîtriser l'art du mentalisme
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {MODULES.map((module) => {
          const IconComponent = getIconComponent(module.icon);
          return (
            <TouchableOpacity
              key={module.id}
              style={styles.moduleCard}
              onPress={() =>
                router.push(`/module/${module.id}` as any)
              }>
              <View style={styles.moduleHeader}>
                <View style={styles.moduleIconContainer}>
                  <IconComponent
                    size={28}
                    color={COLORS.primary}
                    strokeWidth={1.5}
                  />
                </View>
                <View style={styles.moduleInfo}>
                  <Text style={styles.moduleTitle}>{module.title}</Text>
                  <Text style={styles.moduleDescription}>
                    {module.description}
                  </Text>
                </View>
              </View>

              <View style={styles.progressSection}>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${module.progress}%` },
                    ]}
                  />
                </View>
                <Text style={styles.progressText}>{module.progress}%</Text>
              </View>

              <View style={styles.moduleFooter}>
                <View style={styles.statsContainer}>
                  <Text style={styles.statsText}>
                    {module.objectives.length} objectifs
                  </Text>
                  <Text style={styles.statsSeparator}>•</Text>
                  <Text style={styles.statsText}>
                    {module.exercises.length} exercices
                  </Text>
                </View>
                <View style={styles.actionButton}>
                  <Text style={styles.actionButtonText}>Voir le module</Text>
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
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
  moduleCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  moduleHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  moduleIconContainer: {
    width: 56,
    height: 56,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  moduleInfo: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 6,
  },
  moduleDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  progressSection: {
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
    minWidth: 40,
    textAlign: 'right',
  },
  moduleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsText: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  statsSeparator: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginHorizontal: 8,
  },
  actionButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.background,
  },
});
