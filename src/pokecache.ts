export class PokeCache {
    #cache = new Map<string, CacheEntry<any>>();
    #reapIntervalId: NodeJS.Timeout | undefined = undefined;
    #interval: number;
  
    constructor(interval: number) {
        this.#interval = interval;
        this.#startReapLoop();
    }

    #startReapLoop() {
        this.#reapIntervalId = setInterval(this.#reap.bind(this), this.#interval);
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }

    #reap() {
        const cutoff = Date.now() - this.#interval;
        for (const [key, val] of this.#cache) {
            if (val.createdAt < cutoff) {
                this.#cache.delete(key);
                console.log(`reaped: ${key}`);
            }
        }
    }

    add<T>(key: string, val:T) {
        const entry: CacheEntry<T> = {
            createdAt: Date.now(),
            val: val,
        };
        this.#cache.set(key, entry);
    };

    get<T>(key: string): T | undefined {
        const entry = this.#cache.get(key)
        if (entry !== undefined) {
            return entry.val;
        }
        return undefined;
    }
}

export type CacheEntry<T> = {
    createdAt: number;
    val: T;
}
