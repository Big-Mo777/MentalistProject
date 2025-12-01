import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
} from 'react-native';
import { ArrowLeft, Plus, BookOpen, Calendar, Filter } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '@/constants/colors';
import { useState } from 'react';

interface JournalEntry {
  id: number;
  date: string;
  title: string;
  content: string;
  type: 'observation' | 'insight' | 'micro-geste';
}

export default function JournalScreen() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newType, setNewType] = useState<'observation' | 'insight' | 'micro-geste'>('observation');
  const [entries, setEntries] = useState<JournalEntry[]>([
    {
      id: 1,
      date: '2025-11-28',
      title: 'Observation au café',
      content:
        'J\'ai remarqué une personne qui croisait les bras et détournait le regard pendant une conversation. Signes de défensivité ou d\'inconfort.',
      type: 'observation',
    },
    {
      id: 2,
      date: '2025-11-27',
      title: 'Intuition forte',
      content:
        'Ressenti une forte intuition sur l\'état émotionnel d\'un collègue avant même qu\'il ne parle. L\'énergie était palpable.',
      type: 'insight',
    },
  ]);

  const handleAddEntry = () => {
    if (newTitle.trim() && newContent.trim()) {
      const newEntry: JournalEntry = {
        id: Date.now(),
        date: new Date().toISOString().split('T')[0],
        title: newTitle,
        content: newContent,
        type: newType,
      };
      setEntries([newEntry, ...entries]);
      setNewTitle('');
      setNewContent('');
      setModalVisible(false);
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'observation':
        return COLORS.primary;
      case 'insight':
        return COLORS.secondary;
      case 'micro-geste':
        return COLORS.accent;
      default:
        return COLORS.textMuted;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'observation':
        return '👁️ Observation';
      case 'insight':
        return '💡 Insight';
      case 'micro-geste':
        return '✋ Micro-geste';
      default:
        return type;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}>
          <ArrowLeft size={24} color={COLORS.text} strokeWidth={2} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Journal Mentaliste</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setModalVisible(true)}>
          <Plus size={24} color={COLORS.text} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      <View style={styles.filterSection}>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={18} color={COLORS.textSecondary} strokeWidth={2} />
          <Text style={styles.filterText}>Filtrer</Text>
        </TouchableOpacity>
        <Text style={styles.entryCount}>{entries.length} entrées</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {entries.length === 0 ? (
          <View style={styles.emptyState}>
            <BookOpen size={64} color={COLORS.textMuted} strokeWidth={1.5} />
            <Text style={styles.emptyTitle}>Ton journal est vide</Text>
            <Text style={styles.emptyText}>
              Commence à noter tes observations, insights et découvertes
            </Text>
          </View>
        ) : (
          entries.map((entry) => (
            <View key={entry.id} style={styles.entryCard}>
              <View style={styles.entryHeader}>
                <View
                  style={[
                    styles.typeBadge,
                    { backgroundColor: getTypeColor(entry.type) + '20' },
                  ]}>
                  <Text
                    style={[
                      styles.typeText,
                      { color: getTypeColor(entry.type) },
                    ]}>
                    {getTypeLabel(entry.type)}
                  </Text>
                </View>
                <View style={styles.dateContainer}>
                  <Calendar
                    size={14}
                    color={COLORS.textMuted}
                    strokeWidth={2}
                  />
                  <Text style={styles.dateText}>{entry.date}</Text>
                </View>
              </View>
              <Text style={styles.entryTitle}>{entry.title}</Text>
              <Text style={styles.entryContent}>{entry.content}</Text>
            </View>
          ))
        )}
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Nouvelle entrée</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Type d'entrée</Text>
            <View style={styles.typeSelector}>
              <TouchableOpacity
                style={[
                  styles.typeOption,
                  newType === 'observation' && styles.typeOptionSelected,
                ]}
                onPress={() => setNewType('observation')}>
                <Text
                  style={[
                    styles.typeOptionText,
                    newType === 'observation' && styles.typeOptionTextSelected,
                  ]}>
                  👁️ Observation
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.typeOption,
                  newType === 'insight' && styles.typeOptionSelected,
                ]}
                onPress={() => setNewType('insight')}>
                <Text
                  style={[
                    styles.typeOptionText,
                    newType === 'insight' && styles.typeOptionTextSelected,
                  ]}>
                  💡 Insight
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.typeOption,
                  newType === 'micro-geste' && styles.typeOptionSelected,
                ]}
                onPress={() => setNewType('micro-geste')}>
                <Text
                  style={[
                    styles.typeOptionText,
                    newType === 'micro-geste' && styles.typeOptionTextSelected,
                  ]}>
                  ✋ Micro-geste
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Titre</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: Observation au restaurant"
              placeholderTextColor={COLORS.textMuted}
              value={newTitle}
              onChangeText={setNewTitle}
            />

            <Text style={styles.inputLabel}>Notes</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Décris ce que tu as observé ou ressenti..."
              placeholderTextColor={COLORS.textMuted}
              value={newContent}
              onChangeText={setNewContent}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
            />

            <TouchableOpacity
              style={styles.saveButton}
              onPress={handleAddEntry}>
              <Text style={styles.saveButtonText}>Enregistrer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  addButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: 8,
    fontWeight: '600',
  },
  entryCount: {
    fontSize: 14,
    color: COLORS.textMuted,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 0,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    marginTop: 24,
  },
  emptyText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 12,
    paddingHorizontal: 40,
    lineHeight: 22,
  },
  entryCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeBadge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  typeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginLeft: 6,
  },
  entryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  entryContent: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
  },
  closeButton: {
    fontSize: 28,
    color: COLORS.textMuted,
    fontWeight: '300',
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
    marginTop: 16,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  typeOption: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  typeOptionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '20',
  },
  typeOptionText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  typeOptionTextSelected: {
    color: COLORS.primary,
  },
  input: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.background,
  },
});
