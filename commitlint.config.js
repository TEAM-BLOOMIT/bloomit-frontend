export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        // 주로 쓰는 유형
        'feat',
        'fix',
        'refactor',
        'init',
        'chore',
        // 가끔 쓰는 유형
        'style',
        'asset',
        'type',
        'docs',
        'test',
        'rename',
        'remove',
        'perf',
        'build',
        'ci',
        'revert',
        'hotfix',
      ],
    ],
    'subject-case': [0], // 한글 커밋 메시지 허용을 위해 대소문자 제한 해제
  },
};
