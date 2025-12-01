import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle, Circle, Target } from 'lucide-react-native';
import { COLORS } from '@/constants/colors';
import { MODULES } from '@/constants/modules';
import { useState } from 'react';

export default function ModuleDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const module = MODULES.find((m) => m.id === Number(id));
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);

  if (!module) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Module non trouvé</Text>
      </View>
    );
  }

  const toggleExercise = (exerciseId: number) => {
    setCompletedExercises((prev) =>
      prev.includes(exerciseId)
        ? prev.filter((id) => id !== exerciseId)
        : [...prev, exerciseId]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}>
          <ArrowLeft size={24} color={COLORS.text} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{module.title}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.moduleIntro}>
          <Text style={styles.moduleDescription}>{module.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Objectifs</Text>
          <View style={styles.objectivesList}>
            {module.objectives.map((objective, index) => (
              <View key={index} style={styles.objectiveItem}>
                <Target
                  size={20}
                  color={COLORS.primary}
                  strokeWidth={2}
                  style={styles.objectiveIcon}
                />
                <Text style={styles.objectiveText}>{objective}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📚 Contenu</Text>
          {module.content.sections.map((section, index) => (
            <View key={index} style={styles.contentCard}>
              <Text style={styles.contentTitle}>{section.title}</Text>
              <Text style={styles.contentText}>{section.text}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💪 Exercices Pratiques</Text>
          {module.exercises.map((exercise) => (
            <TouchableOpacity
              key={exercise.id}
              style={styles.exerciseCard}
              onPress={() => toggleExercise(exercise.id)}>
              <View style={styles.exerciseHeader}>
                {completedExercises.includes(exercise.id) ? (
                  <CheckCircle
                    size={24}
                    color={COLORS.success}
                    strokeWidth={2}
                  />
                ) : (
                  <Circle size={24} color={COLORS.textMuted} strokeWidth={2} />
                )}
                <Text style={styles.exerciseTitle}>{exercise.title}</Text>
              </View>
              <Text style={styles.exerciseDescription}>
                {exercise.description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.completeButton}>
          <Text style={styles.completeButtonText}>
            Marquer le module comme terminé
          </Text>
        </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
  },
  moduleIntro: {
    marginBottom: 24,
  },
  moduleDescription: {
    fontSize: 16,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 16,
  },
  objectivesList: {
    gap: 12,
  },
  objectiveItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  objectiveIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  objectiveText: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  contentCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  contentTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  contentText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  exerciseCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  exerciseTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    marginLeft: 12,
    flex: 1,
  },
  exerciseDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginLeft: 36,
  },
  completeButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  completeButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.background,
  },
  errorText: {
    fontSize: 18,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 100,
  },
});
