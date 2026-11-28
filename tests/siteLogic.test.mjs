import test from 'node:test';
import assert from 'node:assert/strict';
import {readLocation,decodeCollection,searchProducts,readSavedGifts} from '../src/siteLogic.ts';
import {products} from '../src/catalog.ts';
test('enquiry deep links retain the owning page',()=>{
 assert.deepEqual(readLocation('#corporate?section=enquiry'),{page:'corporate',section:'enquiry'});
 assert.deepEqual(readLocation('#category/mini-gift-collection?section=enquiry'),{page:'category/mini-gift-collection',section:'enquiry'});
 assert.equal(readLocation('#enquiry').page,'contact');
});
test('malformed collection URLs do not throw',()=>{
 assert.equal(decodeCollection('%'),null);
 assert.equal(decodeCollection('Mini%20Gift%20Collection'),'Mini Gift Collection');
});
test('budget suggestion finds only gifts strictly below the budget',()=>{
 const results=searchProducts(' Under ₹1,000 ');
 assert.equal(results.length,8);
 assert.ok(results.every(product=>product.price<1000));
 assert.ok(results.some(product=>product.id==='mini-4-cavity'));
 assert.ok(!results.some(product=>product.id==='premium-10x10'));
});
test('search matches separate words and trims whitespace',()=>{
 assert.equal(searchProducts('  festive hamper ').length,15);
 assert.equal(searchProducts('   ').length,15);
 assert.equal(searchProducts('3 jar')[0].id,'mini-3-jar');
 assert.equal(searchProducts('nonexistent').length,0);
});
test('wishlist accepts valid saved products only and never seeds products',()=>{
 assert.deepEqual(readSavedGifts(null),[]);
 assert.deepEqual(readSavedGifts('broken json'),[]);
 assert.deepEqual(readSavedGifts('{}'),[]);
 assert.deepEqual(readSavedGifts('["mini-3-jar","unknown","mini-3-jar",4]'),['mini-3-jar']);
});
test('catalog has exactly five collections and fifteen unique product IDs',()=>{
 assert.equal(products.length,15);
 assert.equal(new Set(products.map(product=>product.id)).size,15);
 assert.equal(new Set(products.map(product=>product.collection)).size,5);
});
