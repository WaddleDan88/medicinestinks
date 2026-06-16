import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/screen-header';
import { AppText } from '@/components/ui/app-text';
import { Chip } from '@/components/ui/chip';
import { Icon } from '@/components/ui/icon';
import { StarRating } from '@/components/ui/star-rating';
import { POST_TYPE_LIST } from '@/constants/categories';
import { useApp } from '@/context/app-context';
import { colors, radius, shadow, space } from '@/constants/theme';
import { EFFECT_OPTIONS, FLAVOR_OPTIONS, SAMPLE_IMAGES } from '@/data/mockData';
import type { PostType, StrainKind } from '@/data/types';

const KINDS: StrainKind[] = ['Indica', 'Sativa', 'Hybrid'];

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <AppText variant="label" color={colors.inkSoft} style={{ marginBottom: 8 }}>
      {children}
    </AppText>
  );
}

export default function CreatePostScreen() {
  const router = useRouter();
  const { addPost } = useApp();

  const [image, setImage] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [type, setType] = useState<PostType | null>(null);

  // Strain-review fields
  const [strainName, setStrainName] = useState('');
  const [kind, setKind] = useState<StrainKind>('Hybrid');
  const [effects, setEffects] = useState<Set<string>>(new Set());
  const [flavors, setFlavors] = useState<Set<string>>(new Set());
  const [rating, setRating] = useState(0);

  // Science fields
  const [srcTitle, setSrcTitle] = useState('');
  const [srcPublisher, setSrcPublisher] = useState('');
  const [srcUrl, setSrcUrl] = useState('');
  const [verified, setVerified] = useState(false);

  const toggle = (setter: React.Dispatch<React.SetStateAction<Set<string>>>, value: string) =>
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(value)) next.delete(value);
      else next.add(value);
      return next;
    });

  const canPost =
    caption.trim().length > 0 &&
    type !== null &&
    (type !== 'strain' || strainName.trim().length > 0);

  const reset = () => {
    setImage(null);
    setCaption('');
    setType(null);
    setStrainName('');
    setKind('Hybrid');
    setEffects(new Set());
    setFlavors(new Set());
    setRating(0);
    setSrcTitle('');
    setSrcPublisher('');
    setSrcUrl('');
    setVerified(false);
  };

  const submit = () => {
    if (!canPost || !type) return;
    const tags = (caption.match(/#(\w+)/g) ?? []).map((t) => t.slice(1));
    addPost({
      type,
      caption,
      image: image ?? undefined,
      tags: tags.length ? tags : undefined,
      strain:
        type === 'strain'
          ? {
              name: strainName.trim(),
              kind,
              effects: [...effects],
              flavors: [...flavors],
              rating: rating || 0,
            }
          : undefined,
      sources:
        type === 'science' && srcTitle.trim()
          ? [{ title: srcTitle.trim(), publisher: srcPublisher.trim(), url: srcUrl.trim() }]
          : undefined,
      verified: type === 'science' ? verified : undefined,
    });
    reset();
    router.push('/');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScreenHeader
        title="Create post"
        border
        right={
          <Pressable
            onPress={submit}
            disabled={!canPost}
            style={[styles.postBtn, !canPost && { opacity: 0.4 }]}>
            <AppText variant="label" color={colors.white}>
              Share
            </AppText>
          </Pressable>
        }
      />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}>
          {/* Photo */}
          {image ? (
            <View>
              <Image source={image} style={styles.preview} contentFit="cover" transition={250} />
              <Pressable style={styles.removeBtn} onPress={() => setImage(null)}>
                <Ionicons name="close" size={18} color={colors.white} />
              </Pressable>
            </View>
          ) : (
            <View style={styles.photoPlaceholder}>
              <Ionicons name="image-outline" size={30} color={colors.leaf} />
              <AppText variant="label" color={colors.inkSoft}>
                Choose a photo
              </AppText>
            </View>
          )}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8, paddingVertical: 4 }}>
            {SAMPLE_IMAGES.map((uri) => {
              const selected = image === uri;
              return (
                <Pressable key={uri} onPress={() => setImage(uri)}>
                  <Image
                    source={uri}
                    style={[styles.sample, selected && styles.sampleSelected]}
                    contentFit="cover"
                  />
                </Pressable>
              );
            })}
          </ScrollView>
          <AppText variant="caption" color={colors.muted}>
            Sample photos for the prototype — no upload required.
          </AppText>

          {/* Caption */}
          <View>
            <FieldLabel>Caption</FieldLabel>
            <TextInput
              value={caption}
              onChangeText={setCaption}
              placeholder="Share your experience… Use #tags to categorise."
              placeholderTextColor={colors.muted}
              multiline
              style={[styles.input, styles.textArea]}
            />
          </View>

          {/* Post type */}
          <View>
            <FieldLabel>Post type</FieldLabel>
            <View style={styles.wrap}>
              {POST_TYPE_LIST.map((t) => (
                <Chip
                  key={t.key}
                  label={t.label}
                  icon={t.icon}
                  iconSet={t.iconSet}
                  color={t.color}
                  active={type === t.key}
                  onPress={() => setType(t.key)}
                />
              ))}
            </View>
          </View>

          {/* Strain-review fields */}
          {type === 'strain' ? (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Icon set="mci" name="cannabis" size={18} color={colors.strain} />
                <AppText variant="h3" style={{ fontSize: 15 }}>
                  Strain details
                </AppText>
              </View>

              <View>
                <FieldLabel>Strain name</FieldLabel>
                <TextInput
                  value={strainName}
                  onChangeText={setStrainName}
                  placeholder="e.g. Blue Dream"
                  placeholderTextColor={colors.muted}
                  style={styles.input}
                />
              </View>

              <View>
                <FieldLabel>Type</FieldLabel>
                <View style={styles.wrap}>
                  {KINDS.map((k) => (
                    <Chip
                      key={k}
                      label={k}
                      color={colors.strain}
                      active={kind === k}
                      onPress={() => setKind(k)}
                    />
                  ))}
                </View>
              </View>

              <View>
                <FieldLabel>Effects</FieldLabel>
                <View style={styles.wrap}>
                  {EFFECT_OPTIONS.map((e) => (
                    <Chip
                      key={e}
                      label={e}
                      color={colors.pine}
                      active={effects.has(e)}
                      onPress={() => toggle(setEffects, e)}
                    />
                  ))}
                </View>
              </View>

              <View>
                <FieldLabel>Flavor</FieldLabel>
                <View style={styles.wrap}>
                  {FLAVOR_OPTIONS.map((f) => (
                    <Chip
                      key={f}
                      label={f}
                      color={colors.amber}
                      active={flavors.has(f)}
                      onPress={() => toggle(setFlavors, f)}
                    />
                  ))}
                </View>
              </View>

              <View>
                <FieldLabel>Rating</FieldLabel>
                <StarRating rating={rating} size={32} interactive onChange={setRating} />
              </View>
            </View>
          ) : null}

          {/* Science fields */}
          {type === 'science' ? (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Ionicons name="flask" size={17} color={colors.science} />
                <AppText variant="h3" style={{ fontSize: 15 }}>
                  Cite a source
                </AppText>
              </View>

              <View>
                <FieldLabel>Study / article title</FieldLabel>
                <TextInput
                  value={srcTitle}
                  onChangeText={setSrcTitle}
                  placeholder="e.g. Cannabidiol in Anxiety and Sleep"
                  placeholderTextColor={colors.muted}
                  style={styles.input}
                />
              </View>
              <View>
                <FieldLabel>Publisher</FieldLabel>
                <TextInput
                  value={srcPublisher}
                  onChangeText={setSrcPublisher}
                  placeholder="e.g. The Permanente Journal"
                  placeholderTextColor={colors.muted}
                  style={styles.input}
                />
              </View>
              <View>
                <FieldLabel>Link (URL)</FieldLabel>
                <TextInput
                  value={srcUrl}
                  onChangeText={setSrcUrl}
                  placeholder="https://…"
                  placeholderTextColor={colors.muted}
                  autoCapitalize="none"
                  keyboardType="url"
                  style={styles.input}
                />
              </View>

              <Pressable style={styles.verifyToggle} onPress={() => setVerified((v) => !v)}>
                <Ionicons
                  name={verified ? 'checkbox' : 'square-outline'}
                  size={22}
                  color={verified ? colors.verified : colors.muted}
                />
                <View style={{ flex: 1 }}>
                  <AppText variant="bodyStrong" style={{ fontSize: 14 }}>
                    Mark as verified info
                  </AppText>
                  <AppText variant="caption" color={colors.muted}>
                    Confirm your claim is backed by the cited, reputable source.
                  </AppText>
                </View>
              </Pressable>
            </View>
          ) : null}

          {/* Responsible-use note */}
          <View style={styles.note}>
            <Ionicons name="information-circle-outline" size={16} color={colors.leaf} />
            <AppText variant="caption" color={colors.inkSoft} style={{ flex: 1 }}>
              By posting you confirm this is for community & education only — no sales or
              transactions. Content is intended for adults 21+ and medical patients.
            </AppText>
          </View>

          <Pressable
            onPress={submit}
            disabled={!canPost}
            style={[styles.submit, !canPost && { opacity: 0.4 }]}>
            <Ionicons name="leaf" size={18} color={colors.white} />
            <AppText variant="title" color={colors.white}>
              Share with the community
            </AppText>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.cream },
  content: { padding: space.md, gap: space.md, paddingBottom: space.huge },
  postBtn: {
    backgroundColor: colors.forest,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: radius.pill,
  },
  preview: { width: '100%', aspectRatio: 1, borderRadius: radius.lg, backgroundColor: colors.mist },
  removeBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoPlaceholder: {
    width: '100%',
    aspectRatio: 1.9,
    borderRadius: radius.lg,
    backgroundColor: colors.mist,
    borderWidth: 1.5,
    borderColor: colors.sageSoft,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  sample: {
    width: 64,
    height: 64,
    borderRadius: radius.md,
    backgroundColor: colors.mist,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  sampleSelected: { borderColor: colors.forest },
  input: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: space.md,
    paddingVertical: 12,
    fontFamily: 'PlusJakartaSans_400Regular',
    fontSize: 15,
    color: colors.ink,
  },
  textArea: { minHeight: 100, textAlignVertical: 'top' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  section: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.lineSoft,
    padding: space.md,
    gap: space.md,
    ...shadow.sm,
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  verifyToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    backgroundColor: '#F4F8FB',
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: '#DCEAF2',
    padding: space.sm,
  },
  note: {
    flexDirection: 'row',
    gap: 8,
    backgroundColor: colors.mist,
    borderRadius: radius.md,
    padding: space.sm,
    alignItems: 'flex-start',
  },
  submit: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.forest,
    paddingVertical: 16,
    borderRadius: radius.lg,
    ...shadow.md,
  },
});
