/** ********************************************************************************************
 *                                                                                             *
 * Please read the following tutorial before implementing tasks:                               *
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise    *
 *                                                                                             *
 ********************************************************************************************* */

function getPromise(number) {
  return new Promise((resolve, reject) => {
    if (number >= 0) resolve(number);
    else reject(number);
  });
}

function getPromiseResult(source) {
  return source.then(
    () => 'success',
    () => 'fail'
  );
}

function getFirstResolvedPromiseResult(promises) {
  return new Promise((resolve, reject) => {
    let rejectedCount = 0;
    const total = promises.length;
    if (total === 0) {
      reject(new Error('All promises were rejected'));
      return;
    }
    promises.forEach((promise) => {
      promise.then(resolve, () => {
        rejectedCount += 1;
        if (rejectedCount === total) {
          reject(new Error('All promises were rejected'));
        }
      });
    });
  });
}

function getFirstPromiseResult(promises) {
  return new Promise((resolve, reject) => {
    promises.forEach((promise) => {
      promise.then(resolve, reject);
    });
  });
}

function getAllOrNothing(promises) {
  return Promise.all(promises);
}

function getAllResult(promises) {
  return Promise.all(
    promises.map((promise) =>
      promise.then(
        (value) => value,
        () => null
      )
    )
  );
}

function queuePromises(promises) {
  return promises.reduce(
    (acc, promise) => acc.then((str) => promise.then((value) => str + value)),
    Promise.resolve('')
  );
}

module.exports = {
  getPromise,
  getPromiseResult,
  getFirstResolvedPromiseResult,
  getFirstPromiseResult,
  getAllOrNothing,
  getAllResult,
  queuePromises,
};
