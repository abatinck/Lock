/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import LockScreen from './components/LockScreen';

export default function App() {
  return (
    <div className="relative h-[100dvh] w-full bg-black flex flex-col items-center justify-center overflow-hidden">
      <LockScreen />
    </div>
  );
}
