import assert from "node:assert/strict";
import test from "node:test";
import { FAVORITES_KEY, readFavorites, toggleFavorite } from "../src/lib/favorites.ts";

function createStorage(initial = null) {
  let value = initial;
  return {
    getItem: () => value,
    setItem: (key, next) => {
      assert.equal(key, FAVORITES_KEY);
      value = next;
    },
  };
}

test("お気に入りを追加・削除し、ほかの施設の保存状態を保持する", () => {
  const storage = createStorage();
  assert.deepEqual(readFavorites(storage), []);
  toggleFavorite(storage, "first");
  toggleFavorite(storage, "second");
  toggleFavorite(storage, "first");
  assert.deepEqual(readFavorites(storage), ["second"]);
});

test("破損した保存内容を上書きせず、読み書きの失敗を伝える", () => {
  const invalid = createStorage('["first", 3]');
  assert.throws(() => toggleFavorite(invalid, "second"), /不正/);
  assert.throws(() => readFavorites(invalid), /不正/);
  assert.throws(() => readFavorites(createStorage("{")), SyntaxError);
  assert.throws(() => readFavorites({ getItem() { throw new Error("read failed"); } }), /read failed/);
  assert.throws(() => toggleFavorite({
    getItem: () => null,
    setItem() { throw new Error("write failed"); },
  }, "first"), /write failed/);
});
