import { computeEmbedding, cosineSimilarity } from '../src/util/embeddings';

describe('embeddings', () => {
  it('computes stable size', () => {
    const v = computeEmbedding('hello world', 32);
    expect(v).toHaveLength(32);
  });

  it('similarity higher for similar texts', () => {
    const a = computeEmbedding('HDFC Bank earnings Q1', 32);
    const b = computeEmbedding('HDFC Bank Q1 results', 32);
    const c = computeEmbedding('Bananas and apples', 32);
    expect(cosineSimilarity(a, b)).toBeGreaterThan(cosineSimilarity(a, c));
  });
});


