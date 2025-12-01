import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle, XCircle, Award } from 'lucide-react-native';
import { COLORS } from '@/constants/colors';
import { useState } from 'react';

const GAME_DATA: Record<
  string,
  {
    title: string;
    instructions: string;
    questions: { question: string; options: string[]; correct: number }[];
  }
> = {
  'intuition-pulse': {
    title: 'Intuition Pulse',
    instructions:
      'Observe attentivement chaque situation et devine l\'émotion dominante. Fais confiance à ton intuition!',
    questions: [
      {
        question:
          'Une personne croise les bras, détourne légèrement le regard et a la mâchoire serrée.',
        options: ['Joie', 'Défensivité', 'Surprise', 'Tristesse'],
        correct: 1,
      },
      {
        question:
          'Les sourcils sont levés, la bouche est légèrement ouverte, les yeux sont écarquillés.',
        options: ['Colère', 'Peur', 'Surprise', 'Dégoût'],
        correct: 2,
      },
      {
        question:
          'Un sourire asymétrique accompagné d\'un contact visuel intense et d\'une posture ouverte.',
        options: ['Confiance', 'Nervosité', 'Ennui', 'Méfiance'],
        correct: 0,
      },
    ],
  },
  'ton-regard': {
    title: 'Ton & Regard',
    instructions:
      'Analyse le ton de voix et le regard pour identifier l\'état émotionnel de la personne.',
    questions: [
      {
        question:
          'Voix monotone, regard fuyant, pauses fréquentes dans le discours.',
        options: ['Excitation', 'Malaise', 'Colère', 'Joie'],
        correct: 1,
      },
      {
        question:
          'Voix forte et claire, regard direct et soutenu, débit rapide.',
        options: ['Assurance', 'Peur', 'Tristesse', 'Doute'],
        correct: 0,
      },
    ],
  },
  'visages-flash': {
    title: 'Visages Flash',
    instructions:
      'Identifie rapidement l\'expression faciale. Tu as 3 secondes par visage!',
    questions: [
      {
        question: 'Coins de la bouche vers le bas, front plissé, yeux mi-clos.',
        options: ['Tristesse', 'Colère', 'Réflexion', 'Dégoût'],
        correct: 0,
      },
      {
        question: 'Nez plissé, lèvre supérieure relevée, yeux plissés.',
        options: ['Peur', 'Joie', 'Dégoût', 'Surprise'],
        correct: 2,
      },
    ],
  },
};

export default function GameScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const gameData = GAME_DATA[id as string];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);

  if (!gameData) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Jeu non trouvé</Text>
      </View>
    );
  }

  const handleAnswer = (answerIndex: number) => {
    if (showFeedback) return;

    setSelectedAnswer(answerIndex);
    setShowFeedback(true);

    const isCorrect =
      answerIndex === gameData.questions[currentQuestion].correct;
    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < gameData.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setGameComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setGameComplete(false);
  };

  if (gameComplete) {
    const percentage = Math.round(
      (score / gameData.questions.length) * 100
    );
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}>
            <ArrowLeft size={24} color={COLORS.text} strokeWidth={2} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{gameData.title}</Text>
          <View style={styles.placeholder} />
        </View>

        <View style={styles.completionContainer}>
          <Award size={80} color={COLORS.primary} strokeWidth={1.5} />
          <Text style={styles.completionTitle}>Jeu terminé!</Text>
          <Text style={styles.completionScore}>
            Score: {score}/{gameData.questions.length}
          </Text>
          <Text style={styles.completionPercentage}>{percentage}%</Text>

          <View style={styles.feedbackCard}>
            <Text style={styles.feedbackTitle}>
              {percentage >= 80
                ? '🌟 Excellent travail!'
                : percentage >= 60
                  ? '👍 Bon travail!'
                  : '💪 Continue à pratiquer!'}
            </Text>
            <Text style={styles.feedbackText}>
              {percentage >= 80
                ? 'Tu as une excellente intuition. Continue à développer tes capacités!'
                : percentage >= 60
                  ? 'Tu es sur la bonne voie. Avec plus de pratique, tu deviendras encore meilleur.'
                  : 'Chaque essai est une opportunité d\'apprendre. Réessaye et observe les détails!'}
            </Text>
          </View>

          <TouchableOpacity style={styles.actionButton} onPress={handleRestart}>
            <Text style={styles.actionButtonText}>Rejouer</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => router.back()}>
            <Text style={styles.secondaryButtonText}>Retour aux jeux</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const question = gameData.questions[currentQuestion];
  const isCorrect = selectedAnswer === question.correct;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}>
          <ArrowLeft size={24} color={COLORS.text} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{gameData.title}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.gameInfo}>
          <Text style={styles.instructions}>{gameData.instructions}</Text>
          <View style={styles.progressInfo}>
            <Text style={styles.progressText}>
              Question {currentQuestion + 1} / {gameData.questions.length}
            </Text>
            <Text style={styles.scoreText}>Score: {score}</Text>
          </View>
        </View>

        <View style={styles.questionCard}>
          <Text style={styles.questionText}>{question.question}</Text>
        </View>

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrectAnswer = index === question.correct;
            const showCorrect = showFeedback && isCorrectAnswer;
            const showIncorrect = showFeedback && isSelected && !isCorrect;

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionButton,
                  isSelected && styles.optionSelected,
                  showCorrect && styles.optionCorrect,
                  showIncorrect && styles.optionIncorrect,
                ]}
                onPress={() => handleAnswer(index)}
                disabled={showFeedback}>
                <Text
                  style={[
                    styles.optionText,
                    (isSelected || showCorrect) && styles.optionTextSelected,
                  ]}>
                  {option}
                </Text>
                {showCorrect && (
                  <CheckCircle size={24} color={COLORS.success} strokeWidth={2} />
                )}
                {showIncorrect && (
                  <XCircle size={24} color={COLORS.accent} strokeWidth={2} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {showFeedback && (
          <View
            style={[
              styles.feedbackContainer,
              isCorrect ? styles.feedbackCorrect : styles.feedbackIncorrect,
            ]}>
            <Text style={styles.feedbackTitle}>
              {isCorrect ? '✅ Correct!' : '❌ Incorrect'}
            </Text>
            <Text style={styles.feedbackText}>
              {isCorrect
                ? 'Excellente observation! Tu as bien identifié les signaux.'
                : `La bonne réponse était: ${question.options[question.correct]}. Observe les détails corporels et contextuels.`}
            </Text>
            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextButtonText}>
                {currentQuestion < gameData.questions.length - 1
                  ? 'Question suivante'
                  : 'Voir les résultats'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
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
  gameInfo: {
    marginBottom: 24,
  },
  instructions: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: 16,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  scoreText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  questionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  questionText: {
    fontSize: 17,
    color: COLORS.text,
    lineHeight: 26,
    fontWeight: '600',
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  optionButton: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surfaceLight,
  },
  optionCorrect: {
    borderColor: COLORS.success,
    backgroundColor: COLORS.success + '20',
  },
  optionIncorrect: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accent + '20',
  },
  optionText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    flex: 1,
  },
  optionTextSelected: {
    color: COLORS.text,
    fontWeight: '600',
  },
  feedbackContainer: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  feedbackCorrect: {
    backgroundColor: COLORS.success + '20',
    borderWidth: 1,
    borderColor: COLORS.success,
  },
  feedbackIncorrect: {
    backgroundColor: COLORS.accent + '20',
    borderWidth: 1,
    borderColor: COLORS.accent,
  },
  feedbackTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginBottom: 16,
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.background,
  },
  completionContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  completionTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 24,
  },
  completionScore: {
    fontSize: 20,
    color: COLORS.textSecondary,
    marginTop: 8,
  },
  completionPercentage: {
    fontSize: 56,
    fontWeight: '800',
    color: COLORS.primary,
    marginTop: 16,
  },
  feedbackCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 24,
    marginTop: 32,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  actionButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 16,
    marginBottom: 12,
    width: '100%',
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.background,
  },
  secondaryButton: {
    backgroundColor: COLORS.surface,
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 16,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  errorText: {
    fontSize: 18,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 100,
  },
});
