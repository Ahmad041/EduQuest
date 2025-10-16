import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\QuizController::index
 * @see app/Http/Controllers/QuizController.php:12
 * @route '/quiz'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/quiz',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\QuizController::index
 * @see app/Http/Controllers/QuizController.php:12
 * @route '/quiz'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::index
 * @see app/Http/Controllers/QuizController.php:12
 * @route '/quiz'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\QuizController::index
 * @see app/Http/Controllers/QuizController.php:12
 * @route '/quiz'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\QuizController::index
 * @see app/Http/Controllers/QuizController.php:12
 * @route '/quiz'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\QuizController::index
 * @see app/Http/Controllers/QuizController.php:12
 * @route '/quiz'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\QuizController::index
 * @see app/Http/Controllers/QuizController.php:12
 * @route '/quiz'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\QuizController::storeResult
 * @see app/Http/Controllers/QuizController.php:16
 * @route '/quiz/complete'
 */
export const storeResult = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeResult.url(options),
    method: 'post',
})

storeResult.definition = {
    methods: ["post"],
    url: '/quiz/complete',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\QuizController::storeResult
 * @see app/Http/Controllers/QuizController.php:16
 * @route '/quiz/complete'
 */
storeResult.url = (options?: RouteQueryOptions) => {
    return storeResult.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\QuizController::storeResult
 * @see app/Http/Controllers/QuizController.php:16
 * @route '/quiz/complete'
 */
storeResult.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeResult.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\QuizController::storeResult
 * @see app/Http/Controllers/QuizController.php:16
 * @route '/quiz/complete'
 */
    const storeResultForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeResult.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\QuizController::storeResult
 * @see app/Http/Controllers/QuizController.php:16
 * @route '/quiz/complete'
 */
        storeResultForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeResult.url(options),
            method: 'post',
        })
    
    storeResult.form = storeResultForm
const QuizController = { index, storeResult }

export default QuizController