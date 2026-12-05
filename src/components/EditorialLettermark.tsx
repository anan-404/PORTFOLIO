import { useThemeMotion } from '../context/ThemeMotionContext.tsx';

export function EditorialLettermark({ className }: { className?: string }) {
  const { theme } = useThemeMotion();

  return (
    <svg viewBox="13 12.5 177 177" className={className} aria-hidden="true" focusable="false">
      <path fill={theme === 'studio' ? '#FFFFFF' : '#171614'} fillRule="evenodd" d="M170 24 150 33 146 43C138 32 127 29 114 30 83 30 52 58 36 94 21 126 19 151 33 166 47 181 70 177 91 160 108 146 123 125 131 105 126 123 120 147 124 159 128 173 138 177 150 173 162 168 173 155 183 144L179 140C170 148 159 160 151 159 142 158 142 149 146 134Z M144 53C138 79 126 111 110 133 96 153 82 165 66 165 52 165 43 154 45 137 48 109 67 76 86 57 102 41 115 36 126 38 135 40 142 45 144 53Z" />
    </svg>
  );
}
